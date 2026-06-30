import { AllureRuntime } from 'allure-js-commons';
import { CucumberJSAllureFormatter } from 'allure-cucumberjs';

/**
 * allure-cucumberjs v2+ requires a small reporter file like this one,
 * pointed to from cucumber.json's "format" array, instead of a bare
 * "allure-cucumberjs/reporter" string. See package README for details.
 */
export default class AllureReporter extends CucumberJSAllureFormatter {
  constructor(options: ConstructorParameters<typeof CucumberJSAllureFormatter>[0]) {
    super(
      options,
      new AllureRuntime({ resultsDir: 'allure-results' }),
      {
        labels: [
          {
            pattern: [/@feature:(.*)/],
            name: 'epic',
          },
        ],
      }
    );
  }
}
