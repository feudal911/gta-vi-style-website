# 🎮 GTA VI Style Website

Um website moderno e responsivo inspirado no estilo visual do GTA VI da Rockstar Games, construído com Next.js, GSAP e ScrollTrigger para criar animações cinematográficas baseadas no scroll.

## 🌐 **Site Online**
**🔗 Demo:** [Ver o site funcionando](https://gta-vi-style-website.vercel.app) *(após deploy)*

## ✨ Características

- **Design Fullscreen**: Cada seção ocupa a tela inteira com transições suaves
- **Animações GSAP**: Animações sincronizadas com o scroll usando ScrollTrigger
- **Efeitos Parallax**: Fundos com movimento parallax para criar profundidade
- **Responsivo**: Layout adaptado para desktop e mobile
- **Performance Otimizada**: Animações suaves e carregamento eficiente

## 🚀 Seções do Website

### 1. **Hero Section**
- Logo GTA VI com animação de entrada
- Vídeo de fundo com efeito parallax
- Botão de call-to-action animado

### 2. **Vice City Section**
- Imagem de fundo com parallax
- Texto descritivo com animações de entrada
- Estatísticas do jogo com efeitos visuais

### 3. **Characters Section**
- Grid de personagens com fotos
- Animações individuais para cada personagem
- Efeitos de hover interativos

### 4. **Map Section**
- Mapa interativo com localizações
- Marcadores animados com informações
- Efeitos de zoom e parallax

### 5. **Branches Section**
- Ramos que crescem e se expandem com o scroll
- Animações individuais para cada ramo
- Efeitos de crescimento escalonado e rotação
- Partículas flutuantes e texto decorativo

### 6. **Story Section**
- Narrativa do jogo com animações de texto
- Call-to-action para pré-venda
- Footer com informações da Rockstar

## 🛠️ Tecnologias Utilizadas

- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática para melhor desenvolvimento
- **Tailwind CSS** - Framework CSS utilitário
- **GSAP** - Biblioteca de animações profissionais
- **ScrollTrigger** - Plugin GSAP para animações baseadas em scroll

## 📦 Instalação

### Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn

### Passos para instalação

1. **Clone o repositório**
```bash
git clone https://github.com/SEU_USUARIO/gta-vi-style-website.git
cd gta-vi-style-website
```

2. **Instale as dependências**
```bash
npm install
# ou
yarn install
```

3. **Execute o projeto em desenvolvimento**
```bash
npm run dev
# ou
yarn dev
```

4. **Abra no navegador**
```
http://localhost:3000
```

## 🚀 **Deploy para Produção**

### **Opção 1: Vercel (Recomendado)**
1. Conecte sua conta GitHub ao [Vercel](https://vercel.com)
2. Clique em "New Project"
3. Selecione este repositório
4. Clique em "Deploy"
5. Seu site estará online em segundos!

### **Opção 2: Netlify**
1. Conecte sua conta GitHub ao [Netlify](https://netlify.com)
2. Clique em "New site from Git"
3. Selecione este repositório
4. Clique em "Deploy site"

### **Opção 3: GitHub Pages**
1. Vá em Settings > Pages
2. Source: Deploy from a branch
3. Branch: main
4. Folder: / (root)
5. Clique em Save

## 🎯 Como Usar

### Desenvolvimento
```bash
npm run dev          # Inicia o servidor de desenvolvimento
npm run build        # Constrói o projeto para produção
npm run start        # Inicia o servidor de produção
npm run lint         # Executa o linter
```

### Personalização

#### Cores
As cores podem ser personalizadas no arquivo `tailwind.config.js`:
```javascript
colors: {
  'gta-red': '#FF0000',
  'gta-dark': '#0A0A0A',
  'gta-gold': '#FFD700',
}
```

#### Animações
As animações GSAP podem ser ajustadas nos componentes individuais. Cada seção tem seus próprios ScrollTriggers configurados.

#### Imagens
Substitua as URLs das imagens nos componentes por suas próprias imagens ou mantenha as do Unsplash para demonstração.

## 🎨 Estrutura do Projeto

 ```
 src/
 ├── app/
 │   ├── globals.css          # Estilos globais e Tailwind
 │   ├── layout.tsx           # Layout principal da aplicação
 │   └── page.tsx             # Página principal
 ├── components/
 │   ├── HeroSection.tsx      # Seção hero com vídeo
 │   ├── ViceCitySection.tsx  # Seção sobre Vice City
 │   ├── CharactersSection.tsx # Seção de personagens
 │   ├── MapSection.tsx       # Seção do mapa interativo
 │   ├── BranchesSection.tsx  # Seção de ramos animados
 │   └── StorySection.tsx     # Seção da história
 ```

## 🔧 Configurações GSAP

### ScrollTrigger
Cada seção usa ScrollTrigger para sincronizar animações com o scroll:
- `scrub: true` - Sincroniza a velocidade da animação com o scroll
- `start/end` - Define quando a animação deve começar e terminar
- `ease` - Funções de easing para transições suaves

### Animações Principais
- **Fade In/Out**: Opacidade e transformações
- **Parallax**: Movimento de fundos para criar profundidade
- **Scale**: Efeitos de escalonamento
- **Rotation**: Rotações 3D para efeitos cinematográficos

## 📱 Responsividade

O website é totalmente responsivo com:
- Grid adaptativo para diferentes tamanhos de tela
- Tipografia escalável
- Animações otimizadas para mobile
- Touch-friendly para dispositivos móveis

## 🎭 Personalização de Animações

### Ajustando Velocidade
```javascript
ScrollTrigger.create({
  trigger: element,
  start: "top 80%",    // Mais cedo = animação mais lenta
  end: "top 20%",      // Mais tarde = animação mais rápida
  scrub: true
})
```

### Efeitos de Easing
```javascript
ease: "power2.out"     // Suave no final
ease: "back.out(1.7)"  // Efeito de "bounce"
ease: "power3.inOut"   // Suave no início e fim
```

## 🔍 Performance

### Otimizações Implementadas
- Lazy loading de componentes
- Cleanup automático de ScrollTriggers
- Animações otimizadas com `will-change`
- Imagens responsivas e otimizadas

### Monitoramento
Use as ferramentas de desenvolvedor do navegador para:
- Verificar performance das animações
- Monitorar uso de memória
- Analisar FPS durante o scroll

## 🐛 Troubleshooting

### Problemas Comuns

1. **Animações não funcionam**
   - Verifique se o GSAP está registrado
   - Confirme se os refs estão definidos
   - Verifique o console para erros

2. **Performance ruim**
   - Reduza o número de ScrollTriggers
   - Use `will-change` CSS para otimização
   - Considere usar `requestAnimationFrame`

3. **Problemas de scroll**
   - Verifique se o `scrub: true` está configurado
   - Ajuste os valores de `start` e `end`
   - Teste em diferentes dispositivos

## 📚 Recursos Adicionais

- [Documentação GSAP](https://greensock.com/docs/)
- [ScrollTrigger Plugin](https://greensock.com/docs/v3/Plugins/ScrollTrigger)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto é para fins educacionais e de demonstração. As imagens são do Unsplash e os nomes GTA VI são propriedade da Rockstar Games.

## 🙏 Agradecimentos

- Rockstar Games pela inspiração
- GSAP pela biblioteca de animações
- Unsplash pelas imagens de demonstração
- Comunidade Next.js pelo framework incrível

---

**Desenvolvido com ❤️ para demonstrar as capacidades do Next.js e GSAP**

## 🌟 **Demonstração Online**

**🎯 Objetivo**: Criar um website que todos possam ver e usar online!

**📱 Acessível**: Funciona em qualquer dispositivo com internet

**🚀 Performance**: Otimizado para carregamento rápido e animações suaves

**🎨 Visual**: Design cinematográfico inspirado no GTA VI
