class Developer {
  name: string;
  stack: string;

  constructor(name: string, stack: string) {
    this.name = name;
    this.stack = stack;
  }

  introduce() {
    console.log(`Hi, I am ${this.name}, ${this.stack} developer`);
  }
}

const dev1 = new Developer("Pranav", "Full Stack");
dev1.introduce();
