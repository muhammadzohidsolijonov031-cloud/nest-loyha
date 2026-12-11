import { INestApplication } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";


export function SwaggerSetup(app: INestApplication) {
  const config = new DocumentBuilder()
    .setTitle('Uzbek Games In FN2')
    .setDescription(`Good luck`)
    .build()

  const document = () => SwaggerModule.createDocument(app, config)
  SwaggerModule.setup('api/back', app, document)
}
