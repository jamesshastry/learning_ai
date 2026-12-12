---
title: "Modern GPU Programming for MLSys"
author: MLC Community
publisher: MLC Community (online book)
year: 2026
url: https://mlc.ai/modern-gpu-programming-for-mlsys/
source: Grows out of the "Machine Learning Systems" course series at Carnegie Mellon University
repo: https://github.com/mlc-ai/modern-gpu-programming-for-mlsys
tags: [gpu, cuda, mlsys, tensor-cores, blackwell, gemm, flash-attention, tirx, kernel-programming, tma, tmem]
---

# Modern GPU Programming for MLSys

**Original:** [Online book](https://mlc.ai/modern-gpu-programming-for-mlsys/)

**Author:** MLC Community | **Year:** 2026 | **Source:** [mlc.ai](https://mlc.ai/modern-gpu-programming-for-mlsys/)

A hands-on guide to writing high-performance GPU kernels for machine learning
systems, targeting NVIDIA Blackwell (B200) hardware through the TIRx tile IR/DSL.
The book builds from GPU fundamentals up to a SOTA GEMM and Flash Attention 4,
teaching every kernel as three explicit choices — **scope** (who runs it),
**layout** (where data lives), and **dispatch** (which hardware path executes it).

---

# Part I — Understanding the GPU

## GPU Execution Model
*(Part I, Understanding the GPU)*

### TL;DR
This chapter establishes how GPU threads are organized, where data lives, and how compute and data-movement engines cooperate, using NVIDIA's Blackwell SM (B200) as the reference platform. It introduces the nested thread hierarchy, the multiple memory spaces (including Blackwell's new Tensor Memory), and the three-stage GEMM data pipeline. The central lesson is that fast kernels come from overlapping load, compute, and epilogue stages so hardware engines stay continuously busy.

### Key Concepts
- **Execution hierarchy (scope):** thread (scalar unit, has PC + registers, identified by lane ID) → **warp** (32 threads, SIMT — same instruction, private registers, individually maskable for divergence) → **warpgroup** (4 warps = 128 threads; Hopper's `wgmma` unit, also Blackwell's TMEM cooperation unit) → **CTA / thread block** (Cooperative Thread Array; hardware-scheduled unit on one SM with private SMEM) → **cluster** (cooperating CTAs that may span SMs) → **grid** (full launch).
- **Scope:** the set of threads involved in an operation. Different ops have different cooperation granularities — a TMA copy is issued by one thread, a TMEM load is done by a warpgroup's four warps, a `tcgen05` MMA is committed by one elected thread, a 2-CTA MMA spans two CTAs.
- **Memory spaces:** **Global (GMEM/HBM)** device-wide persistent storage; **Shared (SMEM)** per-CTA low-latency scratchpad (up to 228 KB/SM on B200); **Tensor Memory (TMEM)** per-CTA MMA accumulator store (new in Blackwell); **Register File (RF)** per-thread scalars and tile fragments.
- **Tensor Memory (TMEM):** CTA-scoped 2D scratchpad (128 lanes × up to 512 32-bit columns per CTA) physically on the SM, used by `tcgen05` to hold accumulators instead of registers (avoiding register pressure from large MMAs). It is explicitly allocated/freed (not compiler-managed) and read back into registers before the epilogue.
- **Distributed Shared Memory (DSMEM):** because a cluster's CTAs can sit on different SMs, a CTA can directly access a peer CTA's SMEM, avoiding GMEM round trips; SMEM is not merged into one pool (each CTA still owns its own), only cross-CTA access is provided. Completion raises a hardware barrier.
- **Compute units:** **CUDA cores** (general SIMT ALUs for index arithmetic, elementwise math, reductions, control flow — "glue logic") and **Tensor Cores** (fixed-function units computing D = AB + C at tile granularity, often 10×+ higher FLOP/s).

### Notable Techniques / Primitives
- **`tcgen05`** — Blackwell's fifth-generation Tensor Core MMA that writes accumulators to TMEM; **`wgmma.mma_async`** — Hopper's asynchronous warpgroup MMA.
- **TMA (Tensor Memory Accelerator) copy** — one thread issues an async GMEM→SMEM tile copy, records expected byte count, and a completion barrier fires when all bytes arrive.
- **2-CTA cooperative MMA** — two CTAs each supply part of the SMEM operands and jointly issue a larger Tensor Core tile (e.g., producing a 256×256 output).
- **TMA multicast** — one GMEM load delivers the same tile to multiple CTAs, avoiding redundant loads.
- **Three-stage GEMM pipeline** — Load (TMA GMEM→SMEM), Compute (`tcgen05` MMA reads SMEM, accumulates into TMEM), Epilogue (warpgroup reads TMEM→registers, converts dtype, writes GMEM, often staging through SMEM/TMA store); pipelined so compute of tile k overlaps load of k+1 and epilogue of k−1.

### Key Takeaway
Kernel performance is governed by the thread hierarchy, the distinct memory spaces, and the specialized async engines (CUDA cores, Tensor Cores, TMA); the foundational optimization principle is overlapping load, compute, and epilogue so no engine sits idle.

---

## What Makes a Kernel Fast
*(Part I, Understanding the GPU)*

### TL;DR
This chapter introduces the roofline model as the diagnostic framework for kernel performance, showing that a kernel is bounded by the lower of its compute ceiling and its memory-bandwidth×arithmetic-intensity ceiling. It walks through arithmetic intensity of common workloads (elementwise/reduction are memory-bound, GEMM is compute-bound, attention sits between) and the techniques to raise or reach those ceilings. The recurring lesson: diagnose which resource binds, then apply overlap, fusion, blocking, or precision changes accordingly — with B200 ceilings of ~2 PFLOP/s fp16/bf16 and ~8 TB/s HBM.

### Key Concepts
- **Roofline model:** attainable performance ≤ min(peak compute throughput, memory bandwidth × arithmetic intensity). The memory ceiling is a sloped line, the compute ceiling horizontal.
- **Arithmetic intensity (AI):** compute work (algorithmic FLOPs, not instructions) ÷ bytes moved, in FLOP/byte. FLOP convention: add or multiply = 1 FLOP, FMA = 2; GEMM C=A@B work = 2·M·N·K.
- **Ridge point:** peak compute ÷ bandwidth ≈ 2000/8 ≈ **250 FLOP/byte** on B200; left of it = **memory-bound**, right = **compute-bound**. The roofline must specify a memory level (HBM, L2, or SMEM); default is HBM.
- **AI of workloads:** elementwise/reductions (GELU, RMSNorm) have low AI (far left, memory-bound); GEMM AI ≈ N/3 for square fp16 (grows with size due to tile reuse); attention is intermediate and depends on tiling/materialization (Flash Attention raises AI by keeping tiles on-chip).
- **Occupancy:** how much work is resident on an SM; latency is hidden by switching among ready warps. Limited by registers, SMEM, warp slots, and CTA slots. Many Tensor Core kernels deliberately reduce occupancy in favor of explicit overlap (multi-stage SMEM pipelines, large register fragments, TMEM allocations, warp specialization).
- **Overlap as the main lever:** once compute-bound, remaining gap is hardware idle time; the fix is pipelining (load k+1 during compute k during store k−1) rather than removing dependencies.

### Notable Techniques / Primitives
- **Fusion** — keep a producer's intermediate in registers/SMEM/TMEM instead of writing to HBM (GEMM+epilogue, normalization fusion, attention without materializing scores).
- **Blocking for reuse** — tile the problem so A/B tiles stay on-chip; simplified model AI ≈ 2·B_M·B_N / (s·(B_M+B_N)), i.e. AI ≈ B/s for square tiles. Worked fp16 examples: 16×16 tile → 8 FLOP/byte, 64×64 tile → 32 FLOP/byte.
- **Smaller dtypes** — fp32→fp16/fp8/fp4 raises AI (fewer bytes/value), offset by scale-factor/conversion metadata.
- **Memory-roof techniques** — move each byte once, avoid redundant reads, coalesced/vectorized access, TMA for bulk regular tiles, keep enough requests in flight.
- **Async mechanisms serving overlap** — **TMA** (GMEM→SMEM), **mbarriers** (completion/resource handoff so a consumer waits only when data is needed), **tcgen05** (async Tensor Core), **TMEM** (long-lived accumulators), **warp specialization** (producer/consumer roles), **clusters** (larger cooperative tiles, multicast).
- **Optimization ladder** — first large jump is thread-copy tiled path → TMA-backed path; then gains from software pipelining, warp specialization, CTA clusters, and multi-consumer execution.

### Key Takeaway
Estimate arithmetic intensity, find the binding ceiling, decide memory- vs compute-bound, and optimize the actually-limiting resource — without this diagnosis, optimization is just "parameter tuning by feel."

---

## Data Layout and Its Notation
*(Part I, Understanding the GPU)*

### TL;DR
This chapter defines data layout as the mapping from a tensor's logical indices to physical storage, showing that identical data in different arrangements can differ by an order of magnitude in performance. It builds up a shape–stride notation (`S[(shape):(strides)]`), extends it with hardware-named axes and a replication construct to describe placement across memory, registers, lanes, TMEM, and whole devices, and finally covers swizzling as a non-affine layer that eliminates shared-memory bank conflicts. The notation is presented as a row-major variant of CuTe extended with explicit hardware-named axes.

### Key Concepts
- **Shape–stride model:** `S[(shape):(strides)]`; address = dot product of logical index with strides (e.g., row-major 4×4 is `S[(4,4):(4,1)]`, addr(i,j)=i·4+j·1). Maps directly to PyTorch/NumPy `.shape`/`.stride()` over a flat buffer.
- **Zero-copy views:** reshape and transpose just rewrite strides (transpose of the 4×4 → `S[(4,3):(1,4)]`, same `data_ptr`). Holds only within a single linear address space with compatible byte/ownership arrangement; changing thread/register ownership or SMEM swizzle requires real data movement (loads, stores, shuffles, `ldmatrix`, transposes).
- **Tile layout:** tiling adds dimensions, not concepts — an 8×8 cut into 2×4 tiles becomes a 4D layout `S[(4,2,2,4):(16,4,8,1)]` with an index split into outer/inner coordinates.
- **Named axes:** tag each stride with the space it moves through — `@m` (memory), `@laneid` (warp lanes), `@reg` (registers), `@warpid` (warps), `@TLane`/`@TCol` (TMEM coordinates), `@gpuid_x`/`@gpuid_y` (devices). Lets one notation describe register fragments and distributed sharding uniformly.
- **Replication `R[n:stride]`:** marks a copied dimension — for GPU meshes (`R[2:1@gpuid_x]`) and for intra-kernel hardware broadcast, notably Blackwell block-scaled MMA scale factors stored in 32 TMEM lanes and `warpx4`-broadcast to 128 lanes, carrying no new data.
- **Bank conflicts & swizzling:** SMEM is organized into banks; multiple lanes hitting different addresses in the same bank serialize. Tensor programs read both rows and columns, so a row-efficient layout conflicts on columns. Swizzling XORs the column index with the row to spread both across banks.

### Notable Techniques / Primitives
- **Swizzle atoms / modes:** `SWIZZLE_128B` (8×128 B atom, needs ≥128-byte contiguous dim = 64 fp16 elements, covers a full 32-bank line), `SWIZZLE_64B` (8×64 B), `SWIZZLE_32B` (8×32 B), plus a 16 B interleaved mode; rule `physical_sector = logical_sector XOR row`. Prefer the largest atom the contiguous dimension can fill.
- **Swizzle as a composed non-affine layer:** not part of the affine `S[...]` map — the layout places an element at a linear `@m` address, then swizzle permutes it, written as `ComposeLayout(swizzle, tile)` in the TIRx layout API; one consistent mode must be used across every op touching the tile.
- **TMA descriptor integration:** a multi-dimensional (e.g. 3D) TMA box describes both atom tiling and the per-atom swizzle, so a single TMA load lays out and swizzles the tile into SMEM with no separate pass; the required swizzle is generation-specific.
- **Scale-factor packing:** `SFA[m, sf]` packs at TMEM lane `m mod 32`, column `(m//32)·4 + sf`; byte-packing modes (`scale_vec` 1X/2X/4X) and `cta_group::2` split are deferred to a later chapter.

### Key Takeaway
A layout is shape plus strides (`S[(shape):(strides)]`), extended with hardware-named axes and replication to describe placement across all GPU storage spaces; swizzling is a separate non-affine XOR remapping composed on top to remove bank conflicts, and the physical arrangement — not the numeric data — is what determines whether a kernel is fast.

---

## Tensor Core Operand Layouts Across GPU Generations
*(Part I, Understanding the GPU)*

### TL;DR
This chapter traces how NVIDIA Tensor Core operand handling evolves across Ampere, Hopper, and Blackwell while the core operation stays fixed at `D = A·B + C`. The Tensor Core does not consume abstract matrices—it requires operands in exact hardware layouts, so what changes each generation is the operand data path, the swizzle mechanism, and where the accumulator lives (registers → shared memory descriptors → TMEM).

### Key Concepts
- **Three memory constraints:** global memory coalescing (warp lanes should hit few contiguous aligned segments), shared memory bank conflicts (32 banks; same-bank access serializes), and—for Tensor Cores—operands matching the exact layout the specific MMA instruction expects.
- **Swizzling:** permuting physical shared-memory addresses (logical tile unchanged) to spread accesses across banks and avoid conflicts.
- **Ampere model:** warp-level `mma.sync.aligned.m16n8k*`; A, B, and C/D accumulator are per-thread register fragments distributed across 32 lanes, built from 8×8 subtile units. Fixed lane→element mapping (e.g., accumulator lane `l` holds rows `l/4` and `l/4+8`, cols `2*(l%4)` and `2*(l%4)+1`). Swizzle done by hand-written index math (`physical_col = logical_col xor row`).
- **Hopper model:** `wgmma` reads operands directly from shared memory via matrix descriptors (fields: start address, leading/stride dimension offsets, swizzle mode, base offset), eliminating explicit `ldmatrix` for SMEM-sourced operands. Swizzle becomes a named descriptor format that TMA writes and `wgmma` reads must agree on. Accumulator still a register fragment.
- **Blackwell model:** `tcgen05.mma` writes the accumulator into Tensor Memory (TMEM) instead of registers; epilogue uses `tcgen05.ld` to bring it back. Block-scaled modes (`mxfp8`, `nvfp4`) add scale-factor operands `SFA(M,SFK)`/`SFB(N,SFK)` that live in TMEM.

### Notable Techniques / Primitives
- `ldmatrix.sync.aligned.m8n8.x1/.x2/.x4.shared.b16` (with optional `.trans`): warp-collective load scattering 8×8 tiles from SMEM into register fragments; row base addresses supplied per-lane (`.x1` uses lanes 0–7, `.x4` uses 0–31).
- Layout notation like `S[(8,4,2) : (4@laneid, 1@laneid, 1@m)]` describing scatter across lanes plus per-lane register slot.
- Hopper shared-memory matrix descriptors with `SWIZZLE_NONE/32B/64B/128B` modes selecting atom shape and XOR permutation; K-major vs MN-major interpretation.
- Blackwell TMEM coordinates `TLane`/`TCol`; scale factors staged via `global → SMEM (TMA) → TMEM (tcgen05.cp)` because TMA cannot write TMEM directly; `warpx4` broadcast pattern `S[(32, sf_per_mma):(1@TLane,1@TCol)] + R[4:32@TLane]`; `scale_vec` 1X/2X/4X byte packing.

### Key Takeaway
The MMA operation is stable, but the operand path, tile shapes/dtypes, and accumulator location shift each generation; descriptors make the layout contract explicit but don't remove the work—the data-movement path, memory layout, and Tensor Core instruction must all agree on one physical arrangement, or the hardware silently reads wrong or slow bytes.

---

## Async Data Movement: TMA
*(Part I, Understanding the GPU)*

### TL;DR
The Tensor Memory Accelerator (TMA) is a dedicated hardware copy engine for asynchronous rectangular tile transfers between global and shared memory: one thread issues the copy and the engine moves the bytes, freeing warps from address arithmetic. It can swizzle tiles as it writes so data lands directly in MMA-ready layout, and it pairs with `mbarrier` completion signaling to build the producer–consumer pipelines central to Hopper and Blackwell GEMM/attention kernels.

### Key Concepts
- **Thread copy vs. TMA copy:** thread copies give per-access control but cost instructions/registers; TMA copies offload large regular operand tiles to hardware. The dispatch choice is framed by three abstractions—layout (arrangement), scope (which threads/CTAs participate), and dispatch (thread vs TMA).
- **Swizzled destination layouts:** TMA permutes only the physical shared-memory placement, not the logical tile. The TMA descriptor, the SMEM tile layout, and the later MMA instruction must all describe the same layout or bytes end up misarranged.
- **3D TMA:** addresses the SMEM box as `(group, row, col)`—the group dimension walks across swizzle atoms (tiling) while row/col address within one atom—so a single copy both tiles and applies intra-atom swizzle, arriving MMA-ready with no separate pass.
- **Swizzle format selection:** wider swizzle scatters a column across more banks; 128-byte is the default but the tile's contiguous dimension must fill the atom, else step down to 64B or 32B. Rule: pick the largest swizzle the tile can fill.
- **Pipelining:** issue the load for a future tile while the Tensor Core computes the current tile; multi-stage (double/multi-buffered) SMEM rotates roles, with barriers gating each stage.

### Notable Techniques / Primitives
- **Tensor-map descriptor:** records global tensor shape, strides, element size, tile shape, tile coordinates, and swizzle mode.
- **Load completion via `mbarrier`:** `mbarrier.arrive.expect_tx(bytes)` records expected transfer size and performs the issuing thread's arrival; the TMA engine issues complete-tx updates as bytes arrive; the barrier phase flips only when both the arrival count is satisfied and pending bytes reach zero.
- **Store completion via commit group / wait group:** issue stores → commit the group → wait for the group to drain before reusing the source SMEM buffer.
- **Swizzle atom:** the 8×128-byte unit into which SMEM layouts are tiled.

### Key Takeaway
TMA turns tile movement into a fire-and-forget hardware operation described by a tensor-map descriptor, and together with `mbarrier` byte-count tracking it provides the precise asynchronous producer–consumer handoff that keeps Tensor Cores fed in modern GEMM and attention kernels.

---

## Tensor Cores: `tcgen05`
*(Part I, Understanding the GPU)*

### TL;DR
`tcgen05` is Blackwell's asynchronous Tensor Core MMA instruction family: committed by one elected thread, executed for a warpgroup, and in some modes cooperating across two CTAs in a cluster. Its defining change is that the accumulator now lives in TMEM (Tensor Memory) rather than per-lane registers, turning long-lived accumulator state into a TMEM allocation/layout problem and requiring explicit completion signaling before results can be read.

### Key Concepts
- **Generational shift:** the Tensor Core still consumes tiles, multiplies, and accumulates, but on Blackwell `tcgen05.mma` writes the accumulator to TMEM instead of registers (Ampere/Hopper used per-lane register fragments).
- **Three framing questions per MMA:** who cooperates (`cta_group::1` one CTA vs `cta_group::2` two CTAs in a cluster); where operands/result live (data operands normally SMEM, A can sometimes come from TMEM, accumulator in TMEM); and how completion is observed (asynchronous—returns after commit while the Tensor Core keeps running).
- **TMEM:** CTA-scoped memory holding the accumulator and some scale-factor operands; 128 hardware Lane rows × up to 512 Col columns, named `TLane`/`TCol` in TIRx notation.
- **Four M-placement cases:** (1) `cta_group::1`, M=128 → row `m`→Lane `m`; (2) `cta_group::1`, M=64 → four 16-row runs at Lane stride 32, leaving gaps for a second aligned M=64 MMA; (3) `cta_group::2`, M=256 → contiguous split, CTA0 rows 0–127, CTA1 rows 128–255; (4) `cta_group::2`, M=128 → 64 M rows per CTA with N halves stacked across lower/upper Lane halves.
- **Block-scaled MMA:** low-precision formats (`mxfp8`, `nvfp4`) get per-K-block scale factors; conceptually `acc += (Aq*scale_a)*(Bq*scale_b)`. Scale dtypes: `e8m0` (powers of two), `e4m3` (small floats). Scale factors are read from TMEM even though A/B stay in SMEM.

### Notable Techniques / Primitives
- `tcgen05.mma` (async matrix-multiply-accumulate into TMEM), `tcgen05.ld` (load accumulator TMEM→registers for epilogue), `tcgen05.cp` (copy scale factors SMEM→TMEM, needed because TMA writes only SMEM).
- `.kind::f16` accumulate path (vs default f32-in-TMEM); block-scaled formats `mxfp8`/`nvfp4`; scale tensors `SFA(M,SFK)`/`SFB(N,SFK)` with `SFK = K/B`.
- `cta_group::2` semantics: even CTA issues the instruction and commits the completion barrier for the pair; SFA split by M across the pair, SFB multicast since both CTAs multiply the same B tile.
- Full Blackwell GEMM tile flow: `TMA → SMEM`; `tcgen05.cp → TMEM` (scales); `tcgen05.mma → TMEM` accumulate; completion barrier (mbarrier/commit group); `tcgen05.ld → registers → store`.

### Key Takeaway
Moving the accumulator to TMEM reshapes the entire Blackwell kernel around three contracts that must stay matched—the SMEM operand layout, the TMEM accumulator/scale-factor layout, and the asynchronous completion signal—so `tcgen05` and TMEM must be understood together, with mode and M shape dictating placement into the 128-Lane × ≤512-Col TMEM space.

---

## Special Memory: TMEM
*(Part I, Understanding the GPU)*

### TL;DR
TMEM (Tensor Memory) is a Blackwell-only, per-SM 2D scratchpad (128 Lane rows × up to 512 Col columns, CTA-scoped) that holds the Tensor Core accumulator for `tcgen05.mma` instead of keeping it in registers. It exists to relieve register pressure so larger, higher-throughput MMA tiles are feasible. Unlike registers, TMEM is a budgeted CTA resource that the kernel must explicitly allocate, lay out, move data through, and free.

### Key Concepts
- **What TMEM is:** A per-SM two-dimensional scratchpad, 128 Lane rows by up to 512 Col columns (each Col is a 32-bit column), scoped to the owning CTA and used by `tcgen05`.
- **Why it exists (register pressure):** On Hopper and earlier, the Tensor Core accumulator lived in registers; larger MMA tiles produced larger accumulator fragments that crowded out other values. TMEM moves accumulators off registers.
- **Blackwell's change:** `tcgen05.mma` writes its accumulator into TMEM rather than registers throughout compute; block-scaled MMA also stages scale factors in TMEM.
- **Explicitly managed:** Unlike compiler-assigned registers, TMEM must be allocated, addressed with a correct layout, moved in/out with dedicated instructions, and freed by the kernel — treated as a budgeted resource like shared memory.

### Notable Techniques / Primitives
- **Layout notation:** e.g. `S[(128, N) : (1@TLane, 1@TCol)]` — 128 rows along Lane, N columns along Col.
- **Allocation:** Per-CTA; one warp requests a range of TMEM columns in units of 32 columns (rounded up), receives a base TMEM address, and must explicitly free it.
- **Three data-movement paths** (ordinary `ld.shared`/`st.shared` cannot touch TMEM):
  - `tcgen05.ld` — TMEM → registers (epilogue); distributed across a warpgroup, lowers to four warp-level ops (each warp handles 32 of the 128 Lane rows). Load-shape family: `.16x64b`, `.16x128b`, `.16x256b`, `.32x32b`, `.16x32bx2` with repeat factors `.x1`–`.x128`.
  - `tcgen05.st` — registers → TMEM (staging fragments for a later `tcgen05` op).
  - `tcgen05.cp` — shared memory → TMEM (bulk copy, typically scale factors for block-scaled MMA).
- **Asynchrony & completion:** All three paths are async. `tcgen05.ld` completes via `tcgen05.wait::ld`; `tcgen05.st` via `tcgen05.wait::st`; `tcgen05.cp` (like `tcgen05.mma`) via a commit group and an mbarrier.

### Key Takeaway
TMEM sits in the middle of the Blackwell Tensor Core data path (TMA→SMEM→`tcgen05.mma`→TMEM→`tcgen05.ld`→epilogue) as a first-class, explicitly managed, budgeted CTA resource that trades manual management for the ability to run larger, faster Tensor Core tiles.

---

## Async Coordination: mbarriers
*(Part I, Understanding the GPU)*

### TL;DR
Because TMA and Tensor Core (`tcgen05`) operations are asynchronous, issuing work does not mean it has finished, so every async handoff needs an explicit completion signal — the mbarrier. An mbarrier is a shared-memory object holding an arrival counter and a phase bit; producers `arrive` and consumers `wait`, and the phase bit lets a small fixed set of barriers be reused across a long pipelined K-loop.

### Key Concepts
- **Why async coordination is needed:** Async ops overlap memory movement and compute, but program order can't prove data readiness. Failure modes include MMA reading a tile TMA is still writing, an epilogue reading TMEM before the Tensor Core finishes, or waiting on the wrong condition (deadlock).
- **Producer–consumer shape:** Producers arrive when work completes; consumers wait before using data. Same mechanism serves TMA→MMA, MMA→epilogue, and buffer reuse.
- **Phase tracking for reuse:** A barrier isn't a one-shot flag; its phase bit flips each completed round, allowing reuse across many iterations without confusing completions.
- **Stage bookkeeping:** A fixed number of shared-memory stages + matching barriers + a small set of phase values in registers; the stage index selects the buffer/barrier, the phase distinguishes current from previous use.

### Notable Techniques / Primitives
- **mbarrier:** Shared-memory sync object with an arrival counter and phase bit; `init` sets expected arrivals (phase 0), `arrive` reduces outstanding work, `wait` blocks until the expected phase completes.
- **`mbarrier.arrive.expect_tx(bytes)`:** For TMA loads — counts as the issuing thread's arrival AND records the expected byte budget. The phase flips only when both the arrival count and the pending tx byte count reach zero.
- **`tcgen05.commit.mbarrier::arrive`:** Attaches a barrier arrival to the Tensor Core commit path; MMA does not auto-advance a barrier, so omitting this makes the consumer wait forever.
- **Direct thread arrival:** Ordinary thread code can arrive directly, e.g. signaling a shared-memory buffer is free for reuse.
- **Phase toggling pattern:** Keep expected phase in a register; toggle after each successful wait so iterations alternate phases before reusing a barrier.

### Key Takeaway
In a pipelined GEMM, each wait and arrive marks a concrete ownership transfer (tile ready, accumulator readable, or buffer reusable); mbarriers with phase tracking let you reuse one barrier per stage across the whole K-loop rather than allocating one per K tile.

---

## Advanced: Cluster Launch Control
*(Part I, Understanding the GPU)*

### TL;DR
Cluster Launch Control (CLC) is a Blackwell feature that turns tile scheduling in persistent kernels from a static formula into dynamic, hardware-driven work stealing: a resident cluster asks the grid scheduler to cancel a not-yet-launched cluster and inherit its coordinates. It reuses the existing async/mbarrier completion model and mainly improves tail behavior and load balancing when tile costs are non-uniform.

### Key Concepts
- **Persistent kernels:** Keep a fixed set of CTAs/clusters resident (roughly one work owner per SM, not a guaranteed 1:1) and loop them over many output tiles instead of launching one CTA per tile.
- **The scheduling question:** After a cluster finishes a tile, where does the next tile come from? Static formula is simple but fixes the schedule before runtime, giving poor tails with uneven/non-divisible tiles. CLC asks hardware at runtime.
- **CLC vs. thread block clusters:** Thread block clusters (cluster-level sync + distributed shared memory) came with Hopper; CLC is the Blackwell addition that makes scheduling over cluster coordinates dynamic — a running cluster cancels a pending launch and inherits its coordinates.
- **Main benefit:** Clusters that finish early pull more work instead of idling — better load balancing and tail behavior.

### Notable Techniques / Primitives
- **`clusterlaunchcontrol.try_cancel.async`:** Async request to cancel a pending cluster launch and return its coordinates as a 16-byte record in shared memory; completion signaled via an mbarrier using byte-count completion (same barrier-and-phase model as TMA).
- **`clusterlaunchcontrol.query_cancel.is_canceled`:** Returns a predicate — true = pending cluster found/canceled/coordinate returned; false = no work left.
- **`clusterlaunchcontrol.query_cancel.get_first_ctaid`:** Read only when `is_canceled` is true; extracts the first CTA id decoded into the next output tile.
- **Work-stealing loop (5 steps):** (1) issue `try_cancel` for a possible next tile; (2) compute the current tile while the request is in flight; (3) wait on the response mbarrier; (4) query `is_canceled`; (5) continue with `get_first_ctaid` coordinate or exit.
- **Request-placement optimization:** Issue the request *before* computing the current tile so the long-latency scheduler request overlaps useful work.

### Key Takeaway
CLC delivers dynamic, hardware-driven work stealing for Blackwell persistent kernels via two PTX instructions (async `try_cancel` + `query_cancel` reads), reusing the mbarrier completion model and requiring only a scheduler swap — with the biggest wins at the tail and under non-uniform tile costs.

---

# Part II — TIRx Overview

## Introduction to TIRx
*(Part II, Introduction to TIRx)*

### TL;DR
TIRx (Tensor IR neXt) is a Python DSL, shipped as `tvm.tirx` in the Apache TVM wheel, for authoring GPU kernels at the IR level while targeting Blackwell GPUs (`sm_100a`, e.g. B200). It exposes hardware directly (threads, shared/tensor memory, barriers, `tcgen05` MMA) but through structured IR that the compiler can lower, verify, and schedule. Its organizing principle is that every tile operation is defined by three orthogonal choices — Scope, Layout, and Dispatch — which are lifted "into the open" instead of being hidden in raw CUDA/PTX intrinsic arguments and address arithmetic.

### Key Concepts
- **Three design elements** — every tile op answers *who / where / how*: **Scope** (which threads run it), **Layout** (where operand tiles physically live), **Dispatch** (which hardware path executes it).
- **Tile ops abstract instruction sequences** — a single `Tx.gemm_async` with K=64 lowers to a sequence of `tcgen05.mma` steps because the hardware MMA K-atom is 16; "we write the tile, not the sequence."
- **Memory hierarchy made explicit** — SMEM (via an `SMEMPool`), TMEM (holding the accumulator, allocated with `tcgen05.alloc`), and registers, all named in the kernel.
- **Fully inspectable compilation** — both the TIRx (TVMScript) IR and the emitted CUDA C are viewable; nothing is hidden.

### Notable Techniques / Primitives
- **Scopes:** `Tx.cta.copy` (CTA-scoped, all 128 threads help), `Tx.gemm_async` issued once by an elected thread, `Tx.wg.copy_async` (warpgroup-scoped TMEM readback, row by row).
- **Dispatch:** `dispatch="tcgen05", cta_group=1` selects the Blackwell Tensor Core path; copies can later swap to TMA without changing scope or layout.
- **Layout primitives:** `TileLayout`, `S`, `TLane`, `TCol`, `tid_in_wg`; swizzled SMEM via `tma_shared_layout` and `SwizzleMode.SWIZZLE_128B_ATOM`.
- **Sync/allocation:** mbarrier init, `cta_sync()`, `tcgen05.alloc` (512 cols) and dealloc.
- **First kernel (`hgemm_v1`)** computing one 128×128 tile of `D = A Bᵀ`, K=64, fp16 operands / fp32 accumulator, `BLK_M/N/K = 128/128/64` on a 1×1 grid.
- **Compilation flow:** wrap `PrimFunc` in an `IRModule`, `tvm.compile(mod, target="cuda", tir_pipeline="tirx")`; the central pass **`LowerTIRx`** resolves each primitive against its scope/layout/dispatch contract. Verified against `(A.float() @ B.float().T).half()` with `rtol=2e-2, atol=1e-2`.

### Key Takeaway
TIRx makes the normally-hidden decisions of scope, layout, and dispatch into explicit, structured IR, so a single readable kernel demonstrates the full GPU data path end-to-end and compiles and runs on Blackwell with both IR and generated CUDA C open to inspection.

---

## TIRx Layout API
*(Part II, TIRx Layout API)*

### TL;DR
The TIRx layout API turns layout notation into compiler objects, where a layout maps one *logical* coordinate to a *set* of *physical* coordinates over named hardware axes (typically a singleton, but a set under replication/broadcast). A `TileLayout` is composed of three parts applied in order — Shard, Replica, Offset — and evaluated as `L(x) = { D(x) + r + O | r ∈ R }`. Non-affine shared-memory swizzles are kept as a separate composable XOR layer (`SwizzleLayout` / `ComposeLayout`) to break bank conflicts while preserving tile contents.

### Key Concepts
- **Three-part layout model:** **Shard (`D`)** built by `S[...]` partitions the logical index and gives the base physical coordinate; **Replica (`R`)** built by `R[...]` adds broadcast copies independent of the logical index; **Offset (`O`)** a fixed coordinate added to every result.
- **Iters** — the underlying representation: triples `(extent, stride, axis)` describing a strided walk over one named hardware axis. The same physical axis may appear in multiple iters.
- **Named hardware axes, no anonymous dimensions:** grid (`bx,by,bz`), cluster (`cbx,cby,cbz`), thread (`tx, warpid, laneid, tid_in_wg, wid_in_wg, wgid`), memory (`m`), scratchpad (`P,F`), banks (`Bank`), and TMEM (`TLane, TCol`). The axis name is semantically part of the layout — `1@tx` ≠ `1@tid_in_wg`.
- **Logical→physical (set-valued) direction** chosen deliberately because replication is common and isn't naturally a physical→logical function.
- **Non-power-of-two shapes are normal** — e.g., a TMEM layout spanning 224 columns (leaving capacity for two accumulator stages plus scale factors in a block-scaled FP8 GEMM).
- **Separation of concerns:** the layout states only *where* data lives; higher-level tile primitives decide whether an operation can legally/efficiently use that placement.

### Notable Techniques / Primitives
- **Notation:** `S[(128,256):(1@TLane,1@TCol)]`, `R[4:32@TLane]`, `5@warpid` (offset). Construction via `TileLayout(S[...] + R[...] + offset)` or `TileLayout.from_iters(...)`.
- **Attaching layouts:** `pool.alloc(shape, dtype, layout=...)` or `T.decl_buffer(..., layout=...)`.
- **Forward mapping `layout.apply(*coord)`** in four steps: flatten logical coord → split flat index across shard extents → accumulate `cₖ*sₖ @ aₖ` per axis plus offset → apply replica iters. Returns a coordinate dict/set.
- **Ready-made constructors:** `tmem_datapath_layout(datapath, rows, cols)`, `tcgen05_atom_layout(instr_shape, tensor_shape, dtype)` for `tcgen05.ld/.st`, `wg_local_layout(cols, rows=128)`.
- **Swizzling:** `SwizzleLayout(per_element=M, swizzle_len=B, atom_len=S)` (requires `S ≥ B`) composed via `ComposeLayout(swizzle, tile)`. For float16 a 16-byte vector = 8 elements → `M = log2(8) = 3`; a 128-byte swizzle uses `SwizzleLayout(3,3,3)`. Swizzle in the TIRx layout, TMA descriptor, and MMA expectation must all match.

### Key Takeaway
A layout in TIRx is exactly shard (placement) + replica (broadcast copies) + offset (shift), evaluated logical→physical as a set over explicitly named hardware axes, with non-affine bank-conflict swizzles factored out as a separate composable XOR layer — keeping the on-page notation and in-kernel code nearly identical.

---

# Part III — GEMM: Tiled to SOTA

## Building a Tiled GEMM
*(Part III, GEMM: Tiled to SOTA)*

### TL;DR
This chapter builds a correct tiled GEMM (`D = A·Bᵀ`) on Blackwell incrementally, prioritizing correctness over performance, editing the same "single contract with three terms" (scope / layout / dispatch) at each step. The fixed data path is GMEM→SMEM, `tcgen05.mma` consuming SMEM into TMEM accumulators, then TMEM→registers→GMEM in the epilogue; each optimization changes only *how* each hop happens. The progression is: (1) sequential single-tile GEMM, (2) K-loop accumulation, (3) spatial tiling across a multi-CTA grid.

### Key Concepts
- **GEMM as the core workload** under linear layers, attention projections, and convolutions; `D[m,n] = Σₖ A[m,k]·B[n,k]`, with the transpose falling out of storing B as N rows of length K, so contracting along K reads Bᵀ. Throughput = `2·M·N·K / (t·10¹²)` TFLOPS.
- **Fixed data path, changing mechanics:** GMEM→SMEM load, `tcgen05.mma` (SMEM operands → TMEM fp32 accumulators), epilogue TMEM→registers→GMEM.
- **Layout as contract** — swizzled SMEM placement readable by both TMA and `tcgen05.mma`.
- **mbarrier phase semantics** — a 1-bit phase (0/1) tracking async completion, central to the K-loop correctness hazard.
- **fp32 accumulation** held in TMEM to control rounding error, cast to fp16 only at writeback.

### Notable Techniques / Primitives — Optimization Steps
- **Step 1 — Sequential single-tile GEMM:** one 128×128 output tile, K=64. Scope = single warpgroup (128 threads); Dispatch = synchronous `Tx.copy` loads + `tcgen05` MMA. Five stages: Allocate → Load (cooperative `Tx.cta.copy` + `cta_sync()`) → Compute (nested `warp_id==0` then `elect_sync()` guards leave one thread issuing `Tx.gemm_async` + `tcgen05.commit`; K=64 > MMA_K=16 lowers to a sequence of `tcgen05.mma` K-atoms; `accum=False` overwrites TMEM) → Writeback (`Tx.wg.copy_async` lowers to `tcgen05.ld`, gated by `tcgen05.wait.ld()`; cast fp32→fp16) → Deallocate.
- **Step 2 — K-loop accumulation:** same single output tile, reused SMEM/TMEM. Walk K in `BLK_K=64` chunks; `accum=False` on chunk 0, `accum=(i != 0)` later. **Critical phase-flip hazard:** one reused mbarrier's 1-bit phase flips on each arrival; `try_wait(bar, phase)` blocks until the internal phase differs, so `phase_mma ^= 1` must run each iteration — omitting it makes a later `try_wait` return early and read a half-computed accumulator ("a bug that compiles and runs perfectly").
- **Step 3 — Spatial tiling (multi-CTA):** launch a 2D grid `[M//BLK_M, N//BLK_N]`, one CTA per 128×128 output tile. Only scope changes; per-CTA path identical to Step 2. Noted inefficiency: every CTA in a row reloads the same A tiles and every CTA in a column reloads the same B tiles — reuse deferred to persistent scheduling.

### Key Takeaway
A correct tiled GEMM emerges by editing one three-term contract in three moves — add a K-loop, then tile spatially across CTAs — while the fixed GMEM→SMEM→TMEM→registers→GMEM data path stays intact; the subtle mbarrier phase-flip in the K-loop shows why these decisions must be explicit, since the wrong choice compiles and runs yet silently corrupts results.

---

## Pipelining GEMM with TMA
*(Part III, GEMM: Tiled to SOTA)*

### TL;DR
Basic tiled GEMM leaves Tensor Cores idle because a single warpgroup "takes turns" copying tiles and computing. This chapter changes *when* work happens and *by whom* it is scheduled via three steps: TMA async loads (move the copy off the critical path), a double-buffered software pipeline (prefetch), and a persistent kernel + tile scheduler (amortize setup, exploit L2 reuse). SMEM/TMEM/register layouts stay unchanged; the genuinely new idea is asynchronous handoff between hardware units. Benchmarks run at M=N=K=4096 on a B200.

### Key Concepts
- **Asynchronous handoff between hardware units:** loading and computing use separate hardware, so they can overlap; the optimizations restructure scheduling rather than data layout.
- **TMA:** a hardware engine that carries out a full tile transfer from a single issued command by one thread, instead of all 128 threads computing addresses.
- **mbarrier + byte-count completion (loads):** `arrive.expect_tx(total_bytes)` announces expected bytes and must run *exactly once*.
- **Commit-group / wait-group completion (stores):** `cp_async.bulk.commit_group()` then `cp_async.bulk.wait_group(0)` protect SMEM (`Dsmem`) reuse.
- **Double buffering / ring buffer (PIPE_DEPTH):** SMEM becomes a `PIPE_DEPTH`-stage ring; `PIPE_DEPTH=2` is exactly double buffering.
- **Phase-flip cadence:** a single revisited barrier flips its phase every iteration; a per-stage barrier array flips its phase only once per ring trip (when `stage == PIPE_DEPTH - 1`).
- **Persistent kernel:** grid sized to hardware (`SM_COUNT`, 148 on B200), not to the problem; each CTA loops over many tiles.
- **Tile scheduler + L2 reuse:** `ClusterPersistentScheduler2D` with `l2_group_size=8` orders tiles so row-band/column-band neighbors reuse A or B operands kept hot in L2.

### Notable Techniques / Primitives
- **Step 4 — TMA Async Load:** dispatch change only. One thread (`tid == 0`, *not* `elect_sync()`) issues `Tx.copy_async(..., dispatch="tma")`; `arrive.expect_tx` runs once; CTA waits via `mbarrier.try_wait(phase)`. `cta_sync()` is insufficient — it knows nothing about an in-flight TMA transfer; getting it wrong is a silent correctness bug.
- **Step 5 — Software Pipeline (PIPE_DEPTH=2):** layout change only. Add leading `PIPE_DEPTH` dim to `Asmem`/`Bsmem`; make `tma_bar` a per-stage array; prefetch first two stages; index with `stage = k % PIPE_DEPTH`. Caveat: single warpgroup still waits for current MMA before next load — full overlap deferred to Step 7.
- **Step 6 — Persistent Kernel + Tile Scheduler:** scope change only. Grid `bx = T.cta_id([SM_COUNT])`. Amortizes TMEM alloc / barrier init; `l2_group_size=8` for operand reuse. `phase_tma`/`phase_mma` initializers must move *inside* the `while tile_scheduler.valid()` loop so each fresh K-loop starts from a known phase.

### Key Takeaway
Overlap of memory movement and compute comes not from new math but from asynchronous hardware handoffs — TMA moves the copy off the critical path, ring buffers enable prefetch, and persistent scheduling amortizes setup — while correct barrier/byte-count/thread-selection choices are essential because errors surface as silent wrong results, not crashes.

---

## Scaling GEMM with Warp Specialization and Clusters
*(Part III, GEMM: Tiled to SOTA)*

### TL;DR
Even a software-pipelined GEMM has one warpgroup doing load, MMA, and writeback in sequence, so engines idle waiting on each other. Three steps push toward cuBLAS-level throughput by changing *who cooperates*: warp specialization (dedicate warps to jobs connected by a pipeline), 2-CTA clusters (two CTAs share SMEM to produce one 256×256 tile), and multi-consumer specialization (two MMA consumers share one B tile). On a B200 at 4096³ the kernel reaches 0.094 ms — matching cuBLAS (~744× over a 70 ms baseline).

### Key Concepts
- **Warp specialization:** each job is pinned to a specific warp so producer (TMA load), consumer (MMA), and writeback run concurrently, joined by a software pipeline.
- **Forward/backward barriers (`source2destination`):** four barriers coordinate three actors — readiness signals forward, buffer-release signals backward.
- **Barrier type follows completion mechanism:** `TMABar` = mbarrier with byte counting; `TCGen05Bar` = signaled by `tcgen05.commit()`; TMA stores fall back to commit/wait groups.
- **PipelineState:** ring-buffer cursor tracking `stage` and `phase`; initial phase is opposite at the two ends (producer `phase=1`, consumer `phase=0`). Same starting phase at both ends deadlocks or corrupts.
- **Named warpgroup barriers:** once warpgroups run different code, `cta_sync()` deadlocks; use `warpgroup_sync(10)` (16 named barriers, IDs 0–15).
- **2-CTA cluster:** two CTAs form a cluster and read each other's SMEM; one cooperative `tcgen05` MMA (`cta_group=2`) produces a single 256×256 tile, roughly doubling arithmetic intensity.
- **Multi-consumer warp specialization:** a staged B tile in SMEM feeds two MMA consumers multiplying *different* A blocks against the *same* B.

### Notable Techniques / Primitives
- **Step 7 — Warp Specialization + Pipeline (WG_NUMBER=2):** Roles — TMA producer (WG1 warp3), MMA consumer (WG1 warp0), writeback (WG0 all warps). Four barriers: `tma2mma` (data ready), `mma2tma` (buffer reusable), `mma2ld` (TMEM results ready), `ld2mma` (TMEM free). SMEM budget 228 KB/SM.
- **Step 8 — 2-CTA Cluster:** cluster launch `T.cta_id_in_cluster([CTA_GROUP,1])`; cooperative MMA `cta_group=2`; cross-CTA SMEM `map_shared_rank(Bsmem, cta_id=1)`; `cta_mask=3` (`11`); `cluster_sync()` replaces `cta_sync()`. Only CTA-0 issues the one cross-SM `tcgen05.mma`. Reaches 0.104 ms (~676×).
- **Step 9 — Multi-Consumer (NUM_CONSUMER=2, WG_NUMBER=3):** WG2 warp0/warp1 = two consumers writing TMEM [0:256]/[256:512], warp3 = TMA producer loading 2×A + 1×B/stage; WG0/WG1 = writeback. Share B not A. Chunked writeback `EPI_N=64` avoids register spilling.

### Key Takeaway
The whole progression is "one pattern at different scales" — what changes is *who cooperates*, not the data layout — and gains shrink down the list (TMA ~142×, pipelining+specialization ~2.2×, clusters ~2.2×, multi-consumer ~10%) because early steps kill memory bottlenecks while the final steps hit the compute ceiling near cuBLAS.

---

# Part IV — Flash Attention

## Flash Attention 4
*(Part IV, Flash Attention)*

### TL;DR
Flash Attention 4 (FA4) computes O = softmax(QKᵀ/√d)V as **two MMAs with softmax wedged between them**, which is what makes it fundamentally harder than GEMM's single repeated MMA. The full score matrix S is never materialized; K/V stream in blocks while per-row running state (row_max, row_sum, O) is updated via online softmax with mandatory rescaling. The kernel adds warp roles for softmax and correction, aliases S/P/O into one 128×512 TMEM allocation, and supports causal masking and GQA — all built on Part I/III primitives (TMA, `tcgen05`, TMEM, barriers).

### Key Concepts
- **Two MMAs + softmax between them:** score MMA (S = Q·Kᵀ) → softmax → value MMA (O += P·V); every difference from GEMM traces to this structural change.
- **Online softmax with running state:** `row_max`, `row_sum`, and `O` accumulator updated per K/V block; S is never fully materialized (~64 MB fp32 at seq=4096).
- **exp2 reformulation:** fold `1/√d` and `log2(e)` into `scale_log2 = log2(e)/√d` and use hardware `exp2`; P is only the numerator, with `O/row_sum` normalization deferred to the epilogue.
- **Mandatory rescaling:** when `row_max` rises, `O_old ← O_old · e^((m_old−m_new)/√d)`; a skip optimization sets `acc_scale=1.0` when the max hasn't moved past `-rescale_threshold` (8.0).
- **TMEM aliasing:** S, P, O share one 128×512 TMEM allocation; two S slots + two O slots (Q-depth 2) fill all 512 fp32 columns, so P aliases the same bytes through a narrower fp16 view — legalized by barriers.
- **Separate per-stream pipelines:** Q depth 2, KV depth 3, TMEM depth 2; the MMA warp *interleaves* score and value MMAs.
- **Causal masking (two ways):** cheap skip (`get_n_block_max` trims K/V trip count) and precise mask (straddling blocks masked to `-inf` via `mask_r2p` before exp).
- **GQA (Grouped Query Attention):** several Q heads share one K/V head; `GQA_RATIO = num_qo_heads // num_kv_heads`; 128 Q-tile rows reinterpreted as seq_pos × q_head via a 3D view (no copy), compute path untouched.

### Notable Techniques / Primitives
- **Warp roles (4 warpgroups / 512 threads):** WG3 warp1 = TMA load; WG3 warp0 = *all* MMAs (score and value); WG3 warp2 = TMA store; WG0 = softmax for Q stage 0; WG1 = softmax for Q stage 1; WG2 = correction + epilogue.
- **Tile-primitive path:** GMEM→SMEM (`Tx.copy_async(dispatch="tma")`) → S in TMEM (`Tx.warp.gemm_async`) → softmax read (`tcgen05.ld`) → P written back to TMEM as fp16 → O in TMEM (value MMA with TMEM operand) → epilogue. P must return to TMEM because the value MMA needs it as a *tile operand* (an MMA cannot read scattered per-thread registers as a matrix).
- **Value MMA 96+32 schedule:** `K_SPLIT = 6*MMA_K = 96`; first 96 columns fire once ready while the last 32-chunk's exp/store overlaps the in-flight 96-wide MMA.
- **Barriers:** `q_load`, `kv_load`, `s_ready`, `p_o_rescale`, `p_ready_2`, `o_ready`, `softmax_corr`, `corr_epi`. Type predictable by producer: TMA→`TMABar`, MMA→`TCGen05Bar`, thread-to-thread→`MBarrier`. Caveat: the gate letting the value MMA start is `p_o_rescale`, not `softmax_corr.empty` — confusing them causes wrong-result bugs.
- **Tile scheduling:** `FlashAttentionLinearScheduler` (non-causal) vs `FlashAttentionLPTScheduler` (causal, longest-processing-time front-loads heavy blocks).
- **Verification:** vs `F.scaled_dot_product_attention(..., enable_gqa=True)` at `rtol=atol=1e-2`.

### Key Takeaway
FA4 is harder than GEMM not because of different hardware but because there are simply more tile values (S, P, O) and more handoffs between them, all stemming from inserting softmax between two MMAs — so attention optimization is largely softmax optimization: reformulating exp with exp2 and overlapping softmax/correction with the two MMA phases.

---

## Reference material (not summarized)

The book also ships lookup/reference appendices rather than teaching chapters:
- **Reference** appendix and **Debugging Warp-Specialized Kernels**
- **Compiler Internals** — the TIRx lowering pipeline
- **TIRx Language Reference** — parser utilities, data types & expressions, buffers & memory, control flow, CUDA C++/PTX intrinsics

These are best consulted directly at the source when writing TIRx kernels.
