# IndusTech — Portal Informativo Industrial

O **IndusTech** é um site informativo sobre o setor industrial. Reúne conteúdos introdutórios sobre máquinas, setores de atuação e profissões para facilitar a exploração do universo da indústria.

## Páginas

- **Início** (`index.html`): apresentação do portal e atalhos para os principais conteúdos.
- **Máquinas** (`maquinas.html`): catálogo com pesquisa, filtros por categoria e detalhes dos equipamentos.
- **Setores** (`setores.html`): visão geral de setores e atividades industriais.
- **Profissionais** (`profissionais.html`): profissões e áreas de atuação, com pesquisa.

## Tecnologias

- HTML5 semântico
- CSS3
- JavaScript puro (Vanilla JS)
- Bootstrap 5.3.9 via CDN

A estrutura utiliza elementos como `header`, `nav`, `main`, `section`, `article`, `figure`, listas e `footer`. As páginas não usam elementos `<div>`.

## Como executar

1. Baixe ou extraia o projeto mantendo a estrutura de pastas.
2. Abra `index.html` em um navegador. Para desenvolvimento, você também pode abrir a pasta no Visual Studio Code e usar uma extensão de servidor local, como Live Server.
3. Mantenha uma conexão com a internet para carregar Bootstrap e a fonte DM Sans. As imagens do site são locais.

Não é necessário instalar dependências nem executar um processo de build.

## Estrutura do projeto

```text
IndusTech/
├── index.html
├── maquinas.html
├── setores.html
├── profissionais.html
├── README.md
├── README.txt
├── images/
│   ├── compressor-industrial.jpg
│   ├── esteira-transportadora.jpg
│   ├── fresadora-industrial.jpg
│   ├── industech-icon.png
│   ├── motor-eletrico.jpg
│   ├── prensa-hidraulica.jpg
│   └── torno-cnc.jpg
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Identidade visual

A identidade visual usa azul-marinho (`#14283F`), laranja (`#F28C28`), cinza-claro (`#E9EEF2`) e cinza-azulado (`#263746`).

## Observação

O conteúdo tem caráter informativo e demonstrativo. Todas as imagens e o ícone utilizados no site foram obtidos da [pasta do IndusTech no Google Drive](https://drive.google.com/drive/u/1/folders/1QMjAl0LtCnv-EPh8iDKhzOi_BbLLAM4Q) e estão salvos localmente em `images/`. Apenas Bootstrap e a fonte DM Sans são carregados externamente.
