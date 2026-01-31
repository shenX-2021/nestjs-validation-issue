import { Type } from "class-transformer";
import { IsNotEmpty, IsString, ValidateNested } from "class-validator";

class Text {
    @IsString()
    @IsNotEmpty({ message: 'parameter child can not be empty' })
    child: string;
}

export class NestDTO {
    @ValidateNested({ message: 'parameter parent is wrong' })
    @Type(() => Text)
    parent: string;

    @IsString()
    @IsNotEmpty({ message: 'parameter text can not be empty' })
    text: string;
}