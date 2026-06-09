export namespace MailNamespace {
  export const subjectData = {
    register: {
      subject: 'Код регистранции',
      title: 'Регистрация',
      html: (...args) => `
        <!DOCTYPE html>
        <html lang="ru">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Код регистрации</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    background-color: #f4f4f4;
                    margin: 0;
                    padding: 0;
                }
                .container {
                    max-width: 600px;
                    margin: 50px auto;
                    background: #ffffff;
                    border-radius: 8px;
                    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
                    padding: 20px;
                }
                h1 {
                    color: #333;
                    text-align: center;
                }
                p {
                    font-size: 16px;
                    line-height: 1.5;
                    color: #555;
                }
                .code {
                    display: inline-block;
                    background-color: #007bff;
                    color: white;
                    padding: 10px 15px;
                    border-radius: 5px;
                    font-size: 24px;
                    font-weight: bold;
                    margin: 20px 0;
                }
                .footer {
                    text-align: center;
                    font-size: 12px;
                    color: #aaa;
                    margin-top: 20px;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Здравствуйте!</h1>
                <p>Ваш код регистрации:</p>
                <div class="code">${args[0]}</div>
                <p>Пожалуйста, используйте этот код для завершения процесса регистрации.</p>
                <p>С уважением,<br>Ваша команда</p>
            </div>
            <div class="footer">
                <p>Если у вас возникли вопросы, не стесняйтесь обращаться к нам.</p>
            </div>
        </body>
        </html>
      `,
    },
  };
}
