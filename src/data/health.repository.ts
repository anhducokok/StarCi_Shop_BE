import { Injectable } from '@nestjs/common';

@Injectable()
export class DbRepository {
  async ping(): Promise<boolean> {
    return true;
  }
}
