# Sobre a aplicação

**Portfolio Manager** é uma ferramenta pra quem prefere gerenciar a própria carteira de investimentos, sem depender de recomendações automáticas de plataformas terceiras. O objetivo é te ajudar a organizar seus ativos, definir metas de alocação por categoria e manter a disciplina nos aportes — sempre com base nos seus próprios critérios e sem abrir mão do controle.

Diferente de outras ferramentas por aí, aqui você tem total controle sobre seus dados: seus ativos, notas, metas e valores ficam armazenados no seu navegador. Para atualizar cotações de ações e FIIs, os tickers cadastrados são enviados ao serviço de cotações — seus valores, notas e metas não são enviados. É uma alternativa gratuita e de código aberto para quem segue estratégias como **buy and hold** e **value investing** e quer uma visão clara de onde está e para onde quer ir com a carteira.

### Como funciona

Todos os dados adicionados aqui no aplicativo ficam armazenados localmente no `localStorage` (armazenamento do navegador). Os únicos dados que saem do seu dispositivo são os tickers de ações e FIIs, usados exclusivamente para buscar cotações atualizadas. Seus valores, notas e metas não são enviados a nenhum servidor.

Para facilitar o compartilhamento ou backup dos seus dados, no botão **Dados**, no topo da aplicação, há a opção de exportar ou importar um arquivo com os dados da sua carteira.

#### Como as sugestões funcionam?

O cálculo das sugestões segue uma sequência de passos:

1. É verificado o estado atual da carteira: quais categorias estão com menos ou mais alocação que o desejado;
2. São identificados os maiores déficits de alocação — ou seja, onde a "falta" de investimento é maior — e essas categorias são priorizadas na distribuição do novo aporte;
3. Com as metas já definidas (a porcentagem ideal para cada categoria), os ativos são ordenados pela nota que você deu a cada um dentro da sua categoria, gerando um "peso" que determina quanto alocar para cada ativo;
4. A tabela de sugestões é montada na ordem do déficit de investimento.

**Nota:** na hora de investir, pode não haver um produto adequado disponível ou o investimento mínimo pode ser maior que o valor sugerido. Nesse caso, é melhor não forçar a compra naquela categoria e focar em outras.

### Melhorias em estudo

Estou estudando maneiras de evitar que a carteira fique muito concentrada em uma única empresa ou setor. Uma ideia é limitar o peso máximo de um ativo (algo entre 10% e 15%, ou 20% para investidores mais corajosos). A longo prazo, isso tende a deixar a carteira mais resiliente.
