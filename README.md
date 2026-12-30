# 🎨 Tattoo Switowsky

Website responsivo para um estúdio de tatuagem, desenvolvido com HTML e CSS como parte do meu portfólio de front-end.

O projeto reúne uma apresentação do estúdio, galeria de referências, blog, coleção artística e contato. A interface utiliza fundos escuros, tipografia editorial e detalhes em tons quentes.

![Preview do Tattoo Switowsky](image/preview.png)

## 🌐 Demonstração

[Acessar o Tattoo Switowsky](https://studioswitowsky-shippc.netlify.app/)

## ✨ Funcionalidades

- **Página inicial** — apresentação do estúdio com destaque visual e navegação entre seções.
- **Galeria** — referências de tatuagem em uma grade responsiva, com links para abrir as imagens.
- **Blog** — cards com categoria, data, descrição e links para artigos individuais.
- **Coleção artística** — referências de estilos e projetos de tatuagem com opções de consulta pelo WhatsApp.
- **Contato** — acesso à área de contato do estúdio.
- **Responsividade** — layouts adaptados a celulares, tablets e desktops.
- **Acessibilidade** — textos alternativos, foco visível, link para pular ao conteúdo e respeito à preferência de movimento reduzido.
- **SEO básico** — títulos, descrições e estrutura semântica.

## 🚀 Tecnologias

| Tecnologia | Uso                                                          |
| ---------- | ------------------------------------------------------------ |
| HTML5      | Estrutura semântica das páginas                              |
| CSS3       | Identidade visual, variáveis, Grid, Flexbox e responsividade |

O projeto utiliza HTML e CSS, sem JavaScript.

## 📂 Estrutura do projeto

A organização esperada dos arquivos é a seguinte.

```text
Tattoo-Switowsky/
├── blog/
│   ├── cuidados-pos-tatuagem.html
│   ├── como-escolher-estilo-tatuagem.html
│   └── preparacao-para-tatuagem.html
├── css/
│   └── style.css
├── fonts/
│   ├── display-regular.woff
│   ├── display-italic.woff
│   ├── body-regular.woff
│   └── body-bold.woff
├── image/
│   ├── preview.png
│   ├── slide1.jpg
│   ├── blog/
│   │   ├── blog-1.png
│   │   ├── blog-2.png
│   │   └── blog-3.png
│   ├── works/
│   │   └── work-1.jpg ... work-6.jpg
│   └── products/
│       ├── 01-rosa-artistica.jpg
│       ├── 02-ilustracao-nautica.jpg
│       ├── 03-modelo-tatuado.jpg
│       ├── 04-tatuagem-costas.jpg
│       ├── 05-sessao-tatuagem.jpg
│       └── 06-antebraco-tatuado.jpg
├── index.html
└── README.md
```

Ajuste os nomes das imagens aos caminhos utilizados no HTML. A pasta `products/` pode manter esse nome mesmo com a apresentação da coleção artística.

## 🖥️ Como executar

1. Baixe ou clone o repositório.
2. Abra `index.html` no navegador.

Também é possível usar a extensão Live Server no VS Code durante o desenvolvimento.

Na página principal, o CSS é carregado com

```html
<link rel="stylesheet" href="css/style.css" />
```

Nas páginas dentro de `blog/`, use `../css/style.css`.

## 🎨 Organização do CSS

O projeto utiliza um único arquivo `style.css`, separado por comentários que identificam cada seção.

- Variáveis globais de cores, fontes, espaçamentos e transições
- Reset e estilos compartilhados
- Navegação e Hero
- Botões e links
- Galeria e blog
- Artigos e coleção artística
- Contato e rodapé
- Acessibilidade global
- Responsividade ao final do arquivo

## 🖋️ Tipografia

A identidade visual utiliza Cormorant Garamond nos títulos e Manrope nos textos, com arquivos locais na pasta `fonts/`.

## 📝 Conteúdo e imagens

O blog reúne orientações sobre cuidados após a tatuagem, escolha de estilos e preparação para sessões.

A coleção artística apresenta referências florais, náuticas, ornamentais, lettering e registros de sessões. Os links de consulta direcionam para o WhatsApp.

Antes de publicar, substitua o número de WhatsApp de exemplo pelo contato real do estúdio. Utilize imagens com autorização de uso e em resolução adequada. Referências visuais não representam necessariamente trabalhos realizados pelo estúdio.

## 🎯 Objetivos de aprendizado

- Estruturar páginas com HTML semântico.
- Criar layouts responsivos com CSS Grid e Flexbox.
- Organizar estilos e reutilizar variáveis CSS.
- Melhorar a navegação e a acessibilidade.
- Aplicar uma identidade visual consistente entre as páginas.

## 👨‍💻 Autor

### Wilhan Mac'Arthur

Desenvolvedor Front-end e fundador da **Wilith Agency**.

- [Portfólio profissional](https://wilithagency.netlify.app/)
- [GitHub](https://github.com/shippc)
- [LinkedIn](https://www.linkedin.com/in/wilhanmacarthur/)

---

⭐ Se este projeto foi útil ou serviu de inspiração, considere deixar uma estrela no repositório.
