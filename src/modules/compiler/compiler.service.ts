import { Injectable } from '@nestjs/common';

@Injectable()
export class CompilerService {
  compile(expression: string) {
    const cleanExpr = expression.replace(/\s+/g, '');
    const tokens = cleanExpr.match(/\d+|[+\-*/]/g);

    if (!tokens)
      return { instructions: [], result: 'Xatolik: ifoda topilmadi' };

    const instructions: string[] = [];
    let result: number = parseInt(tokens[0]);

    for (let i = 1; i < tokens.length; i += 2) {
      const operator = tokens[i];
      const operand = parseInt(tokens[i + 1]);

      switch (operator) {
        case '+':
          instructions.push(`ADD ${operand}`);
          result += operand;
          break;
        case '-':
          instructions.push(`SUB ${operand}`);
          result -= operand;
          break;
        case '*':
          instructions.push(`MUL ${operand}`);
          result *= operand;
          break;
        case '/':
          instructions.push(`DIV ${operand}`);
          result /= operand;
          break;
        default:
          return { instructions, result: 'Xatolik: noto‘g‘ri operator' };
      }
    }

    instructions.unshift(`LOAD ${parseInt(tokens[0])}`);
    instructions.push('STORE X');

    return { instructions, result };
  }

  //  ifodani odatiy matematik tarzda hisoblash
  evaluate(expression: string) {
    try {
      // faqat raqamlar + - * / larni ruxsat
      if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
        return { result: 'Xatolik: noto‘g‘ri belgilar mavjud' };
      }

      const sanitized = expression.replace(/\s+/g, '');
      const result = Function(`return (${sanitized})`)();

      return { result };
    } catch (e) {
      return { result: 'Xatolik: ifodani hisoblab bo‘lmadi' };
    }
  }
}
