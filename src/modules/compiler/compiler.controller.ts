import { Controller, Post, Body } from '@nestjs/common';
import { CompilerService } from './compiler.service';

@Controller()
export class CompilerController {
  constructor(private readonly compilerService: CompilerService) {}

  @Post('compile')
  compile(@Body('expression') expression: string) {
    return this.compilerService.compile(expression);
  }

  @Post('evaluate')
  evaluate(@Body('expression') expression: string) {
    return this.compilerService.evaluate(expression);
  }
}
