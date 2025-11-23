import { Module } from '@nestjs/common';
import { CompilerModule } from './modules/compiler/compiler.module';

@Module({
  imports: [CompilerModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
