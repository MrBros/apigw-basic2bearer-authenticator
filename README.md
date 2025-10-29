# apigw-basic2bearer-authenticator
## Sobre
Esse repositório armazena os códigos e informações adicionais de implementação de um API Gateway no Oracle Cloud que recebe credenciais de autorização básicas e, através de uma OCI Function de autenticação implementada em Node.js, converte essas credenciais para um Bearer Token e realiza a chamada autenticada no OIC para integrações que sejam autenticadas apenas por OAuth 2.0.

Além disso, a OCI Function possui um cache que armazena o Bearer Token do usuário de acordo com a implementação da aplicação confidencial. Dessa forma, chamadas subsequentes utilizam o tokem em cache para autenticação, otimizando o tempo de resposta.

### VCN e Subnets
1 - Criar VCN
  
  a - No console do OCI, vá para Networking > Virtual cloud networks
 
  b - Selecione "Create VCN"
  
  c - Insira o nome e o compartimento da VCN
 
  d - Na seção IPv4 CIDR Blocks, insira o valor 10.0.0.0/16
 
  e - Marque a flag "Use DNS hostnames in this VCN" e insira o DNS Label
 
  f - Por fim, clique em Create VCN

2 - Criar Subnet Pública

### OCI Function

1 - Criar Aplicação
  
  a - No console do OCI, vá para Functions > Application
  
  b - Clique em Create Application
  
  c - Dê um nome para a aplicação
 
  d - Selecione a VCN e a Subnet pública criadas em seus respectivos compartimentos
  
  e - Em Shape, selecione GENERIC_ARM
 
  f - Clique em "Create"

2 - Criar a Função
  
  a - Entre na aplicação criada
 
  b - Na seção Details, clique em View guide
 
  c - Clique em Launch Cloud Shell
 
  d - Altere a arquitetura do Cloud Shell para ARM (aarch64)

  e - Siga os passos do guia para configurar o fn CLI no CLoud Shell
 
  f - Feche o Cloud Shell. Na header do console do OCI, clique em Developer Tools e em Code Editor.
 
  g - No terminal do editor, digite o seguinte comando para criar uma nova função com Node.js:
 
  '''
  fn init --runtime node myfunc
  '''
 
  Onde myfunc é o nome desejado da função 
  
  h - Abra o arquivo func.js. Substitua o conteúdo do arquivo pelo arquivo func.js desse repositório.
  
  j - Crie um novo arquivo chamado authenticator.js e adicione o conteúdo do arquivo de mesmo nome desse repositório.
  
  i - Abra o arquivo .yaml. Substitua a tag "name" pelo nome da função 
 
  k - Faça o deploy da aplicação com o seguinte comando:
  
  '''
  fn -v deploy --app myapp
  '''
  
  Onde myapp é o nome desejado da aplicação

  l - Após feito o deploy da função, ela irá aparecer na aba Functions, dentro da aplicação. Entre na Função e vá para a aba Configuration. Aqui serão criados os parâmetros de entrada utilizados para fazer a requisição do token.
  
  m - Crie os seguintes parâmetros. Os respectivos valores devem ser de acordo com a aplicação confidencial criada para realizar chamadas oAuth 2.0 das integrações do OIC. Lembrando que a aplicação deve possuir o grant_type "password". Para criar a aplicação, pode seguir o tutorial: [Setting Up OAuth and Calling Oracle Integration APIs: A Step-by-Step Guide](https://www.youtube.com/watch?v=UrptzZbycm4)

    * CLIENT_ID
    * CLIENT_SECRET
    * SCOPE
    * TOKEN_URL ([IDCS_URL]:443/oauth2/v1/token)

  
  
