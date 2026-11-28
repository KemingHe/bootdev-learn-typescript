function welcome(name: string): string {
  return `Hello, ${name.toLowerCase()}`;
}

function main(): void {
  const projectName = "support.ai";
  console.log(welcome(projectName));
}

main();
