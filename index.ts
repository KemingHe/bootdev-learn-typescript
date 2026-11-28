function welcome(name: string) {
  return `Hello, ${name.toLowerCase()}`;
}

function main(): void {
  const projectName = "support.ai";
  welcome(projectName);
}

main();
