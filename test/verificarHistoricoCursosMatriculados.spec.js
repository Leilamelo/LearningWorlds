const { Builder, By, Key, until } = require('selenium-webdriver');
const assert = require('assert');

describe('VerificarHistoricoCursosMatriculados2', function () {
  this.timeout(60000);
  let driver;
  let vars;

  beforeEach(async function () {
    driver = await new Builder().forBrowser('chrome').build();
    vars = {};
  });

  afterEach(async function () {
    await driver.quit();
  });

  it('VerificarHistoricoCursosMatriculados2', async function () {
    await driver.get("https://iterasys.learnworlds.com/");
    await driver.manage().window().setRect(1136, 1020);

    // Espera até que o botão "Sign in" esteja visível
    await driver.wait(until.elementLocated(By.css("#menuItem5 > .lw-topbar-option-link-lbl")), 20000);
    assert(await driver.findElement(By.css("#menuItem5 > .lw-topbar-option-link-lbl")).getText() == "Sign in");
    await driver.sleep(3000);
    await driver.findElement(By.css("#menuItem5 > .lw-topbar-option-link-lbl")).click();

    await driver.wait(until.elementLocated(By.css(".js-login-full")), 30000);
    assert(await driver.findElement(By.css(".js-login-full")).getText() == "Faça login ou cadastre-se para começar a aprender");

    assert(await driver.findElement(By.css(".mb-10")).getText() == "Digite seu e-mail:");
    await driver.findElement(By.css(".-email-input")).click();
    await driver.findElement(By.css(".-email-input")).sendKeys("leilaamello@gmail.com");

    assert(await driver.findElement(By.css(".pass-input-wrapper")).getText() == "Digite sua senha:");
    await driver.findElement(By.css(".-pass-input")).click();
    await driver.findElement(By.css(".-pass-input")).sendKeys("@Mariza1208");

    assert(await driver.findElement(By.css("#submitLogin > .btn-lbl")).getText() == "Clique aqui para fazer o Login");
    await driver.findElement(By.css("#submitLogin > .btn-lbl")).click();

    // Espera até que o menu "Courses" esteja visível após login
    await driver.wait(until.elementLocated(By.css("#menuItem9 > .lw-topbar-option-link-lbl")), 10000);
    assert(await driver.findElement(By.css("#menuItem9 > .lw-topbar-option-link-lbl")).getText() == "Courses");

    await driver.findElement(By.css("#menuItem9 > .lw-topbar-option-link-lbl")).click();

    await driver.wait(until.elementLocated(By.css("#component_1750969932639_342 .learnworlds-main-text:nth-child(2)")), 10000);
    assert(await driver.findElement(By.css("#component_1750969932639_342 .learnworlds-main-text:nth-child(2)")).getText() == "Meu");
    await driver.findElement(By.css("#component_1750969932639_342 .learnworlds-main-text:nth-child(2)")).click();

    // Rola a tela para baixo após aplicar o filtro
    await driver.executeScript("window.scrollBy(0, 1000);");

    // Espera até que os cursos estejam visíveis
    await driver.wait(until.elementsLocated(By.css(".lw-body-bg")), 10000);
    await driver.sleep(3000);
    await driver.findElement(By.css("#component_1750969932639_342 .learnworlds-main-text:nth-child(2)")).click();
    {
      const elements = await driver.findElements(By.css(".lw-course-card1:nth-child(1) > .lw-course-card--stretched-link"));
      assert(elements.length);
    }
    {
      const elements = await driver.findElements(By.css(".lw-course-card1:nth-child(2) > .lw-course-card--stretched-link"));
      assert(elements.length);
    } {
      const elements = await driver.findElements(By.css(".lw-course-card1:nth-child(3) > .lw-course-card--stretched-link"));
      assert(elements.length);
    } assert(await driver.findElement(By.css(".no-margin-bottom > .learnworlds-button-solid-accent1 > span")).getText() == "Carregar mais");
    
    await driver.findElement(By.css(".no-margin-bottom > .learnworlds-button-solid-accent1 > span")).click();
    await driver.wait(until.elementsLocated(By.css(".col:nth-child(4)")), 10000);
    {
      const elements = await driver.findElements(By.css(".col:nth-child(4) > .lw-course-card--stretched-link"));
      assert(elements.length);
    }
    await driver.sleep(3000);

    await driver.close();

    console.log('✅ Todas as validações passaram com sucesso!');
  });
});