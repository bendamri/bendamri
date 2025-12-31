import chalk from 'chalk';
import { table } from 'table';

export function displaySuccess(message: string) {
  console.log(chalk.green('✓'), message);
}

export function displayError(message: string) {
  console.log(chalk.red('✗'), message);
}

export function displayInfo(message: string) {
  console.log(chalk.blue('ℹ'), message);
}

export function displayWarning(message: string) {
  console.log(chalk.yellow('⚠'), message);
}

export function displayTitle(title: string) {
  console.log(chalk.bold.cyan(`\n${title}\n${'='.repeat(title.length)}`));
}

export function displayTable(data: any[], headers: string[]) {
  const tableData = [headers, ...data];
  console.log(table(tableData));
}

export function formatPrice(price: string | number): string {
  const num = typeof price === 'string' ? parseFloat(price) : price;
  return `$${num.toFixed(2)}`;
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleString('he-IL');
}
