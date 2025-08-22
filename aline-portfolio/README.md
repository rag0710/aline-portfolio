# Portfólio Aline Torres

Um site de portfólio moderno, minimalista e interativo, trilíngue (Português, Inglês e Espanhol), com animações fluidas e design inspirado na Apple.

## 🚀 Características

- **Design Moderno**: Interface minimalista inspirada no design da Apple
- **Trilíngue**: Suporte completo para Português, Inglês e Espanhol
- **Animações Fluidas**: Parallax, fade, sticky storytelling e microinterações
- **Responsivo**: Otimizado para desktop, tablet e mobile
- **Performance**: Construído com React, Tailwind CSS e Framer Motion

## 📋 Seções do Site

1. **Navbar**: Navegação fixa com efeito glass e seletor de idiomas
2. **Hero**: Seção principal com título dinâmico e call-to-action
3. **Abordagem**: Metodologia com sticky storytelling e métricas
4. **Projetos**: Grid de cards animados com projetos destacados
5. **Sobre**: Perfil profissional com skills e disponibilidade
6. **Marquee**: Faixa animada com skills em loop infinito
7. **Contato**: Seção de contato com botões para email, LinkedIn e CV
8. **Footer**: Rodapé simples com links de navegação

## 🛠️ Tecnologias Utilizadas

- **React 19**: Framework JavaScript para interface de usuário
- **Tailwind CSS**: Framework CSS utilitário para estilização
- **Framer Motion**: Biblioteca para animações fluidas
- **React i18next**: Internacionalização e tradução
- **Lucide React**: Ícones modernos e consistentes
- **Vite**: Build tool rápido e moderno

## 📦 Instalação e Execução

### Pré-requisitos
- Node.js 18+ 
- pnpm (recomendado) ou npm

### Instalação
```bash
# Clone o repositório
git clone <url-do-repositorio>

# Entre no diretório
cd aline-portfolio

# Instale as dependências
pnpm install
```

### Desenvolvimento
```bash
# Inicie o servidor de desenvolvimento
pnpm run dev

# O site estará disponível em http://localhost:5173
```

### Build de Produção
```bash
# Gere os arquivos de produção
pnpm run build

# Os arquivos estarão na pasta 'dist'
```

### Preview da Build
```bash
# Visualize a build de produção
pnpm run preview
```

## 🌐 Deploy

### Opções de Deploy

1. **Netlify**: Arraste a pasta `dist` para o Netlify Drop
2. **Vercel**: Conecte o repositório GitHub ao Vercel
3. **GitHub Pages**: Configure GitHub Actions para deploy automático
4. **Servidor Web**: Faça upload da pasta `dist` para seu servidor

### Configuração de Servidor Web

Para servidores web tradicionais (Apache, Nginx), certifique-se de:

1. Configurar redirecionamento para `index.html` para SPAs
2. Configurar headers de cache para assets estáticos
3. Habilitar compressão gzip/brotli

## 📱 Responsividade

O site foi desenvolvido com abordagem mobile-first e é totalmente responsivo:

- **Desktop**: 1024px+
- **Tablet**: 768px - 1023px  
- **Mobile**: 320px - 767px

## 🌍 Idiomas Suportados

- **Português (PT)**: Idioma padrão
- **Inglês (EN)**: Tradução completa
- **Espanhol (ES)**: Tradução completa

O idioma é detectado automaticamente pelo navegador e pode ser alterado pelo usuário.

## 🎨 Customização

### Cores
As cores principais estão definidas no arquivo `src/App.css`:
- Fundo principal: `#0b0e14`
- Gradientes: Variações de roxo, azul e verde
- Texto: Branco com variações de opacidade

### Fontes
- Fonte principal: Inter (Google Fonts)
- Fallback: Fontes sans-serif do sistema

### Animações
As animações podem ser customizadas nos componentes individuais usando Framer Motion.

## 📞 Contato

- **Email**: alinetorresatr94@gmail.com
- **LinkedIn**: [alinedigitalinnovation](https://www.linkedin.com/in/alinedigitalinnovation/)

## 📄 Licença

Este projeto foi desenvolvido como portfólio pessoal. Todos os direitos reservados.

---

**Desenvolvido com ❤️ e tecnologia**

