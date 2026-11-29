---
aliases: ["sensors.h5", "HDF5 I/O", "partition-agnostic loading"]
tags: [hdf5, io, parallel-computing, data-management]
type: concept
first_seen: scientific-computing/108
sources:
  - course: scientific-computing
    lecture: "108"
    timestamps: ["06:20", "08:34", "13:15"]
---
# Partition-Independent HDF5 Handoff

pyLOM writes parallel results to HDF5 files that can be reloaded under any partition, without matching the MPI rank count used to write them. This is what allows the serial SHRED fit to consume parallel-generated sensors and POD coefficients.

## Key Points from Sources

- **scientific-computing Lecture 108**
