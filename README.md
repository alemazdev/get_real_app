# Get Real - Calculadora de Balanço Energético

Aplicação web moderna para rastreamento de balanço energético com cálculos precisos baseados em fórmulas científicas atualizadas.

## 🎯 Características

- ✅ **Autenticação segura** com senha
- ✅ **Cálculo de TMB** usando fórmula Mifflin-St Jeor (2024)
- ✅ **50+ exercícios** com METs atualizados do Compêndio 2024
- ✅ **Cálculo completo de gasto energético**: TMB + NEAT + Exercício + TEF
- ✅ **Resumos de período**: 7, 14 e 30 dias
- ✅ **Persistência em nuvem** com Supabase
- ✅ **Interface moderna** com Tailwind CSS
- ✅ **Totalmente responsivo** (desktop, tablet, mobile)
- ✅ **TypeScript** para segurança de tipos

## 🚀 Stack Tecnológico

- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS 4
- **Backend**: Supabase (PostgreSQL)
- **Hospedagem**: GitHub Pages
- **Icons**: Lucide React

## 📋 Fórmulas Utilizadas

### TMB (Taxa Metabólica Basal)
**Mifflin-St Jeor (2024)** - Mais precisa que Harris-Benedict

**Homem**: (10 × peso) + (6.25 × altura) - (5 × idade) + 5
**Mulher**: (10 × peso) + (6.25 × altura) - (5 × idade) - 161

### Gasto Diário Total
```
Gasto = TMB + NEAT + (MET × peso × horas) + TEF
```

- **TMB**: Taxa Metabólica Basal
- **NEAT**: Non-Exercise Activity Thermogenesis (atividades diárias)
- **Exercício**: MET × peso corporal × horas
- **TEF**: Thermic Effect of Food (10% da ingestão calórica)

## 🔧 Instalação Local

```bash
# Clonar repositório
git clone https://github.com/alemazdev/get_real_app.git
cd get_real_app

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build
```

## 🔐 Configuração

### Supabase
1. Crie uma conta em https://supabase.com
2. Crie um novo projeto
3. Copie as credenciais em `src/lib/supabase.ts`

### Senha
A senha padrão é: `Maaiy@#7`
Altere em `src/hooks/useAuth.ts`

## 📊 Dados Persistidos

- Configurações pessoais (sexo, idade, altura, peso)
- Registros diários (exercício, duração, ingestão)
- Parâmetros metabólicos (TMB, NEAT, TEF)

## 🌐 Deploy

O projeto é automaticamente deployado no GitHub Pages via GitHub Actions.

**URL**: https://alemazdev.github.io/get_real_app/

## 📚 Referências Científicas

- **Mifflin-St Jeor Equation**: Roza & Shizgal (1984), revisado 2024
- **Compêndio de Atividades Físicas 2024**: METs atualizados
- **TEF**: 10% da ingestão calórica (padrão científico)

## 📝 Licença

Uso pessoal

---

**Desenvolvido com ❤️ para rastreamento de saúde e fitness**
