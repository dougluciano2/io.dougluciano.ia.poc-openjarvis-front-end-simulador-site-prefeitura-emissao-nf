# Simulador de Front-end para Automação de Emissão de NF (POC OpenJarvis)

![Status do Projeto](https://img.shields.io/badge/status-Finalizado-green)

## 📖 Sobre o Projeto

Este repositório contém uma aplicação front-end desenvolvida em **Angular**, criada para atuar como a interface visual da Prova de Conceito (POC) do projeto **OpenJarvis**.

Diferente de uma aplicação tradicional, este front-end foi projetado para ser uma **interface de simulação estática**. Ele não se conecta a nenhuma API ou back-end e não possui lógica de negócios. Sua única finalidade é servir como um ambiente de demonstração para um agente de automação (RPA / IA).

A interface simula, de forma simplificada, o portal de uma prefeitura para o preenchimento de dados e emissão de uma Nota Fiscal (NF).

## 🎯 O Papel no Ecossistema OpenJarvis

Este front-end é uma peça-chave para validar o funcionamento do robô da POC OpenJarvis. O fluxo de trabalho pretendido é o seguinte:

1.  Esta aplicação Angular é executada localmente, apresentando o formulário web.
2.  Um robô de automação, utilizando **Selenium**, é iniciado para inspecionar e interagir com a página.
3.  O agente de IA (OpenJarvis) recebe a estrutura do formulário (coletada pelo Selenium) e realiza uma **associação semântica**. Ele compara os campos da tela com os dados da NF a ser emitida (armazenados no Redis) e determina inteligentemente qual dado corresponde a qual campo.
4.  Com base nesse "mapeamento" fornecido pela IA, o Selenium preenche o formulário com os dados corretos (CNPJ, valor, descrição do serviço, etc.).
5.  Ao final, o robô clica no botão "Emitir NF" para concluir a simulação do processo.

Em resumo, este projeto é o **"palco"** onde a automação guiada por IA acontece.

## 🚀 Tecnologias Utilizadas

-   **Angular**: Framework principal para a construção da Single Page Application (SPA).
-   **TypeScript**: Linguagem base para o desenvolvimento em Angular.
-   **HTML5** e **SCSS**: Estrutura e estilização da interface.

## ⚙️ Como Executar o Projeto

Para executar este simulador em sua máquina local, siga os passos abaixo.

### Pré-requisitos
-   [Node.js](https://nodejs.org/en/) (versão LTS recomendada)
-   [Angular CLI](https://angular.io/cli) instalado globalmente: `npm install -g @angular/cli`

### Instalação e Execução

1.  **Clone o repositório:**
    ```bash
    git clone [https://github.com/dougluciano2/io.dougluciano.ia.poc-openjarvis-front-end-simulador-site-prefeitura-emissao-nf.git](https://github.com/dougluciano2/io.dougluciano.ia.poc-openjarvis-front-end-simulador-site-prefeitura-emissao-nf.git)
    ```

2.  **Navegue até o diretório do projeto:**
    ```bash
    cd io.dougluciano.ia.poc-openjarvis-front-end-simulador-site-prefeitura-emissao-nf
    ```

3.  **Instale as dependências:**
    ```bash
    npm install
    ```

4.  **Inicie o servidor de desenvolvimento:**
    ```bash
    ng serve
    ```

A aplicação estará disponível em `http://localhost:4200/`. Agora ela está pronta para receber as interações do seu agente de automação.
