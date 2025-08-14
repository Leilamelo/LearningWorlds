const { Builder, By, Key, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Verificar Histórico de Cursos Matriculados', function () {
  this.timeout(60000);
  let driver;
  let vars;
  const senha = process.env.SENHA_142;

  // Verifica se a variável está configurada
if (!senha) {
    console.error("❌ ERRO: Variável de ambiente SENHA_142 não encontrada!");
    console.error("Dica: Execute no terminal antes de rodar o teste:");
    console.error('setx SENHA_142 "SuaSenhaAqui" (Windows)');
    process.exit(1); // Interrompe a execução
}

// Se chegou aqui, está tudo certo
console.log("✅ Variável SENHA_142 carregada com sucesso.");

  beforeEach(async function () {
    driver = await new Builder().forBrowser('chrome').build();
    vars = {};
  });

  afterEach(async function () {
    await driver.quit();
  });

  it('Verificar Histórico de Cursos Matriculados', async function () {
    // Acessa a página inicial da plataforma
    await driver.get("https://iterasys.learnworlds.com/");
    await driver.manage().window().maximize(); // Define tamanho da janela

    // Aguarda e valida o botão "Sign in"
    await driver.wait(until.elementLocated(By.css("#menuItem5 > .lw-topbar-option-link-lbl")), 20000);
    assert(await driver.findElement(By.css("#menuItem5 > .lw-topbar-option-link-lbl")).getText() == "Sign in");
    await driver.sleep(3000);
    await driver.findElement(By.css("#menuItem5 > .lw-topbar-option-link-lbl")).click();

    // Aguarda tela de login e valida textos
    await driver.wait(until.elementLocated(By.css(".js-login-full")), 30000);
    assert(await driver.findElement(By.css(".js-login-full")).getText() == "Faça login ou cadastre-se para começar a aprender");

    // Preenche e-mail
    assert(await driver.findElement(By.css(".mb-10")).getText() == "Digite seu e-mail:");
    await driver.findElement(By.css(".-email-input")).click();
    await driver.findElement(By.css(".-email-input")).sendKeys("leilaamello@gmail.com");

    // Preenche senha
    assert(await driver.findElement(By.css(".pass-input-wrapper")).getText() == "Digite sua senha:");
    await driver.findElement(By.css(".-pass-input")).click();
    await driver.findElement(By.css(".-pass-input")).sendKeys(senha);

    // Clica no botão de login
    assert(await driver.findElement(By.css("#submitLogin > .btn-lbl")).getText() == "Clique aqui para fazer o Login");
    await driver.findElement(By.css("#submitLogin > .btn-lbl")).click();

    // Aguarda e valida o menu "Courses"
    await driver.wait(until.elementLocated(By.css("#menuItem9 > .lw-topbar-option-link-lbl")), 10000);
    assert(await driver.findElement(By.css("#menuItem9 > .lw-topbar-option-link-lbl")).getText() == "Courses");
    await driver.findElement(By.css("#menuItem9 > .lw-topbar-option-link-lbl")).click();
    await driver.executeScript("window.scrollBy(0, 1000);");

    // Aguarda e aplica filtro "Meu"
    await driver.wait(until.elementLocated(By.css("#component_1750969932639_342 .learnworlds-main-text:nth-child(2)")), 10000);
    assert(await driver.findElement(By.css("#component_1750969932639_342 .learnworlds-main-text:nth-child(2)")).getText() == "Meu");
    await driver.findElement(By.css("#component_1750969932639_342 .learnworlds-main-text:nth-child(2)")).click();

    // Rola a tela para visualizar os cursos
    await driver.executeScript("window.scrollBy(0, 1000);");

    // Aguarda os cursos carregarem
    await driver.wait(until.elementsLocated(By.css(".lw-body-bg")), 20000);
    await driver.sleep(3000);

    // Reaplica o filtro "Meu" (caso necessário)
    await driver.findElement(By.css("#component_1750969932639_342 .learnworlds-main-text:nth-child(2)")).click();

    // Valida os três primeiros cursos visíveis
    {
      const elements = await driver.findElements(By.css(".lw-course-card1:nth-child(1) > .lw-course-card--stretched-link"));
      assert(elements.length);
    }
    {
      const elements = await driver.findElements(By.css(".lw-course-card1:nth-child(2) > .lw-course-card--stretched-link"));
      assert(elements.length);
    }
    {
      const elements = await driver.findElements(By.css(".lw-course-card1:nth-child(3) > .lw-course-card--stretched-link"));
      assert(elements.length);
    }

    // Valida e clica no botão "Carregar mais"
    assert(await driver.findElement(By.css(".no-margin-bottom > .learnworlds-button-solid-accent1 > span")).getText() == "Carregar mais");
    await driver.findElement(By.css(".no-margin-bottom > .learnworlds-button-solid-accent1 > span")).click();

    // Aguarda o carregamento de mais cursos
    await driver.wait(until.elementsLocated(By.css(".col:nth-child(4)")), 10000);
    {
      const elements = await driver.findElements(By.css(".col:nth-child(4) > .lw-course-card--stretched-link"));
      assert(elements.length);
    }
    await driver.close();
    console.log('✅ Todas as validações passaram com sucesso!');
  });
});