import { LoggerService } from '@nestjs/common';

export class AppLogger implements LoggerService {
  private readonly context: string;

  constructor(context = 'App') {
    this.context = context;
  }

  private write(level: string, message: unknown, ...params: unknown[]) {
    const extra = params.length ? { params } : {};
    process.stdout.write(
      JSON.stringify({
        ts: new Date().toISOString(),
        level,
        context: this.context,
        msg: String(message),
        ...extra,
      }) + '\n',
    );
  }

  log(message: unknown, ...params: unknown[]) {
    this.write('info', message, ...params);
  }

  warn(message: unknown, ...params: unknown[]) {
    this.write('warn', message, ...params);
  }

  error(message: unknown, ...params: unknown[]) {
    const [trace, ...rest] = params;
    process.stderr.write(
      JSON.stringify({
        ts: new Date().toISOString(),
        level: 'error',
        context: this.context,
        msg: String(message),
        ...(trace ? { trace } : {}),
        ...(rest.length ? { params: rest } : {}),
      }) + '\n',
    );
  }

  debug(message: unknown, ...params: unknown[]) {
    if (process.env.LOG_LEVEL === 'debug') {
      this.write('debug', message, ...params);
    }
  }

  verbose(message: unknown, ...params: unknown[]) {
    if (process.env.LOG_LEVEL === 'debug') {
      this.write('verbose', message, ...params);
    }
  }

  fatal(message: unknown, ...params: unknown[]) {
    this.write('fatal', message, ...params);
  }
}
