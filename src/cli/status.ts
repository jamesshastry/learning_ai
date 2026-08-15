import { Command } from 'commander';
import { loadConfig } from '../utils/config.js';
import { error, info, formatStatus, formatDuration } from '../utils/logger.js';
import type { CourseConfig } from '../types.js';
import chalk from 'chalk';
import { loadAllArtifacts, loadArtifact } from '../utils/artifacts.js';

/**
 * Register the `learn status` command.
 *
 * Show processing status for all courses or a specific course.
 */
export function statusCommand(program: Command): void {
  program
    .command('status [course]')
    .description('Show processing status for courses')
    .action(async (courseName?: string) => {
      try {
        const config = loadConfig();

        if (courseName) {
          // Show status for a specific course or conference
          const artifact = loadArtifact(config.projectRoot, courseName);
          if (!artifact) {
            error(`No course or conference named "${courseName}".`);
            process.exit(1);
            return;
          }
          printCourseStatus(artifact.config, artifact.ref.itemLabel);
        } else {
          // Show status for everything in the library
          const artifacts = loadAllArtifacts(config.projectRoot);

          if (artifacts.length === 0) {
            info('Nothing tracked yet. Run `learn add` or `learn conference add`.');
            return;
          }

          for (const artifact of artifacts) {
            printCourseStatus(artifact.config, artifact.ref.itemLabel);
            console.log(); // Blank line between artifacts
          }
        }
      } catch (e) {
        error(`Failed to get status: ${(e as Error).message}`);
        process.exit(1);
      }
    });
}

/**
 * Print formatted status for a single artifact.
 *
 * `itemLabel` is "lecture" for courses and "talk" for conferences — the
 * counts and per-item lines are otherwise identical.
 */
function printCourseStatus(course: CourseConfig, itemLabel = 'lecture'): void {
  const university = course.university ? ` (${course.university})` : '';
  console.log(chalk.bold(`${course.name.toUpperCase()} ${course.title}${university}`));

  const counts = {
    completed: 0,
    partial: 0,
    error: 0,
    unavailable: 0,
    pending: 0,
    processing: 0,
  };

  for (const lecture of course.lectures) {
    switch (lecture.status) {
      case 'completed': counts.completed++; break;
      case 'partial': counts.partial++; break;
      case 'error': counts.error++; break;
      case 'unavailable': counts.unavailable++; break;
      case 'pending': counts.pending++; break;
      case 'transcribing':
      case 'analyzing': counts.processing++; break;
    }
  }

  const total = course.lectures.length;
  const parts = [
    `${total} total`,
    counts.completed > 0 ? chalk.green(`${counts.completed} completed`) : null,
    counts.partial > 0 ? chalk.yellow(`${counts.partial} partial`) : null,
    counts.processing > 0 ? chalk.cyan(`${counts.processing} processing`) : null,
    counts.error > 0 ? chalk.red(`${counts.error} error`) : null,
    counts.unavailable > 0 ? chalk.dim(`${counts.unavailable} unavailable`) : null,
    counts.pending > 0 ? chalk.dim(`${counts.pending} pending`) : null,
  ].filter(Boolean);

  const heading = `${itemLabel.charAt(0).toUpperCase()}${itemLabel.slice(1)}s`;
  console.log(`  ${heading}: ${parts.join(' | ')}`);

  for (const lecture of course.lectures) {
    const status = formatStatus(lecture.status);
    const source = lecture.transcript_source
      ? chalk.dim(` (${lecture.transcript_source})`)
      : '';
    const duration = lecture.duration_seconds
      ? chalk.dim(` ${formatDuration(lecture.duration_seconds)}`)
      : '';
    const errorMsg = lecture.error
      ? chalk.red(` — ${lecture.error}`)
      : '';

    console.log(`  ${status} ${lecture.id} ${lecture.title}${duration}${source}${errorMsg}`);
  }
}
