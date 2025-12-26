interface User {
  name: string;
  age: number;
  skills: string[];
}

const student: User = {
  name: "Pranav",
  age: 21,
  skills: ["React", "Node", "TypeScript"]
};

console.log(student);
