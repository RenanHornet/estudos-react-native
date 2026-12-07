# 📱 Estudos em React Native

Repositório dedicado à minha evolução prática em **React Native** com **Expo**, partindo dos fundamentos até a construção de dois aplicativos próprios: um app de previsão do tempo (consumindo API) e um app de controle de estoque e registro de vendas para o bazar da igreja.

## 🎯 Objetivos
* **Fundamentos:** dominar componentes básicos, estados (`useState`), interatividade, listas, inputs e consumo de APIs.
* **App de Previsão do Tempo:** praticar requisições HTTP e exibição de dados dinâmicos.
* **App de Estoque e Vendas (Bazar):** registrar quantidade em estoque, contagem de vendas e método de pagamento (**Pix**, **Débito** ou **Crédito**), sem gerenciamento de valores monetários, com persistência local.

---

## 🗂️ Projetos da Trilha

| Projeto | Pasta | Conceitos Praticados | Status |
| :--- | :--- | :--- | :--- |
| **01. Hello World** | `./01-hello-world` | Estrutura inicial com Expo, `View`, `Text`, `StyleSheet` e Flexbox | ✅ Concluído |
| **02. Status da Loja e Turno** | `./02-status-loja` | `useState`, `TouchableOpacity`, renderização condicional e múltiplos estados | ✅ Concluído |
| **03. Contador de Estoque com Trava** | `./03-contador-estoque` | Estado numérico, atualização com função anterior (`prev`), limites mínimo/máximo e botões desabilitados | ✅ Concluído |
| **04. Próximo passo** | `./04-...` | Em breve | 🚧 Em andamento |

---

## 🛠️ Tecnologias Utilizadas
* [React Native](https://reactnative.dev/)
* [Expo](https://expo.dev/) & Expo Go
* JavaScript (ES6+)

## 🚀 Como rodar qualquer projeto localmente

1. Entre na pasta do projeto desejado (ex.: `03-contador-estoque`):
   ```bash
   cd 03-contador-estoque