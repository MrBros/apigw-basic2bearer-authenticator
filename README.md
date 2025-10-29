# apigw-basic2bearer-authenticator
## Sobre
Esse repositório armazena os códigos e informações adicionais de implementação de um API Gateway no Oracle Cloud que recebe credenciais de autorização básicas e, através de uma OCI Function de autenticação implementada em Node.js, converte essas credenciais para um Bearer Token e realiza a chamada autenticada no OIC para integrações que sejam autenticadas apenas por OAuth 2.0.
Além disso, a OCI Function possui um cache que armazena o Bearer Token do usuário de acordo com a implementação da aplicação confidencial. Dessa forma, chamadas subsequentes utilizam o tokem em cache para autenticação, otimizando o tempo de resposta.

