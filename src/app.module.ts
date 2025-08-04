import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GpusModule } from './gpus/gpus.module';
import { PsusModule } from './psus/psus.module';

@Module({
  imports: [GpusModule, PsusModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
