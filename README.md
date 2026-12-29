# Studio Tattoo Switowsky

Site estático mobile-first para apresentar um estúdio de tatuagem, explorar referências e iniciar uma conversa de agendamento. Feito com HTML, CSS e JavaScript, sem dependências de execução no navegador.

## Abrir o projeto

Abra `index.html` no navegador para uma visualização rápida. Para testar em um servidor local, instale o Node.js 18 ou superior e execute na pasta do projeto.

```bash
npm start
```

Acesse `http://127.0.0.1:3000`. A porta pode ser alterada pela variável de ambiente `PORT`.

A pasta `dist/` incluída no pacote contém a versão estática pronta para publicação. Depois de personalizar o projeto, gere essa pasta novamente com `npm run build`.

## Personalizar para um cliente

Edite `assets/js/studio-config.js`.

- `name` define o nome exibido do estúdio.
- `whatsappNumber` recebe o número real com DDI e DDD, somente dígitos. Deixe vazio enquanto não houver um contato confirmado.
- `instagramUrl` aceita o endereço HTTPS do perfil no Instagram. Quando vazio, o link não aparece.
- `city` é opcional e aparece no rodapé quando preenchido.

Com o número configurado, o botão flutuante abre uma conversa no WhatsApp. O formulário monta um resumo que o visitante pode revisar e enviar. Sem número, o formulário informa a configuração pendente e permite copiar o resumo. Nenhum horário é reservado automaticamente.

Para trocar o conteúdo visual, substitua as imagens em `assets/images/` e ajuste textos alternativos, títulos, descrições e estilos dos cartões em `index.html`. Cada cartão usa `data-style`, `data-title`, `data-description` e `data-style-label` para a ampliação. Ao criar um estilo novo, atualize também os filtros e as opções do formulário. Preserve as versões pequenas e grandes das imagens ou ajuste os caminhos e o `srcset`.

As imagens incluídas são conceituais, geradas por IA. Substitua-as por fotografias reais autorizadas quando apresentar trabalhos ou o espaço de um cliente. O site identifica a galeria como referência visual.

A paleta, a tipografia, os espaçamentos e os limites de largura estão nas variáveis de `assets/css/styles.css`. Atualize também o título e a descrição de cada página HTML ao mudar a marca. As fontes locais incluem suas licenças em `assets/fonts/`.

## Recursos

- Layout mobile-first com navegação adaptável, imagens responsivas e fontes locais.
- Galeria com filtros, ampliação e navegação por teclado.
- Formulário de preparação do agendamento, cópia do resumo e integração com WhatsApp.
- Três guias de leitura e perguntas frequentes expansíveis.
- HTML semântico, foco visível, respeito à preferência de movimento reduzido e links acessíveis.
- Padrões de navegação, variáveis CSS e atualização da rolagem adaptados da base da Wilith Agency.

O projeto não inclui servidor de reservas, pagamentos ou cadastro de clientes. O formulário prepara a mensagem no navegador e não armazena os dados. O número configurado fica público no site.

## Testar e publicar

```bash
npm test
npm run build
```

Os testes verificam a montagem da mensagem, os números, os links e os arquivos locais. A compilação copia os arquivos públicos para `dist/`.

No Netlify, conecte o repositório e use a configuração de `netlify.toml`. O comando executa os testes e gera `dist/` para publicação. Para publicação manual, execute a compilação e envie o conteúdo de `dist/` à hospedagem. Depois de editar a configuração ou os arquivos, gere a pasta novamente.

Os cabeçalhos de segurança em `_headers` são aplicados pelo Netlify. Em outra hospedagem, configure os cabeçalhos equivalentes. Revise título, descrição e contatos antes de publicar.

## Estrutura

```text
index.html              Página principal
blog/                   Guias individuais
assets/css/styles.css   Estilos e variáveis
assets/js/              Configuração, funções e interações
assets/images/          Imagens e ícone
assets/fonts/           Fontes locais e licenças
tests/                  Testes automatizados
server.cjs              Servidor local
build.cjs               Geração dos arquivos públicos
```
