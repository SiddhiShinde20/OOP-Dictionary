const oopData = {
    "class": {
      definition: "A class is a blueprint or template for creating objects. It defines properties (attributes) and behaviors (methods).",
      example: `// Class Example
  #include <iostream>
  using namespace std;
  
  class Car {
  public:
      string brand;
      int year;
  
      void display() {
          cout << "Brand: " << brand << ", Year: " << year << endl;
      }
  };
  
  int main() {
      Car myCar;
      myCar.brand = "Tesla";
      myCar.year = 2024;
      myCar.display();
      return 0;
  }
  // OUTPUT: Brand: Tesla, Year: 2024`
    },
  
    "object": {
      definition: "An object is an instance of a class that represents a real-world entity.",
      example: `// Object Example
  #include <iostream>
  using namespace std;
  
  class Student {
  public:
      string name;
      int age;
  
      void display() {
          cout << name << " is " << age << " years old." << endl;
      }
  };
  
  int main() {
      Student s1;
      s1.name = "Siddhi";
      s1.age = 21;
      s1.display();
      return 0;
  }
  // OUTPUT: Siddhi is 21 years old.`
    },
  
    "constructor": {
      definition: "Constructor is a special method that initializes objects automatically when they are created.",
      example: `// Constructor Example
  #include <iostream>
  using namespace std;
  
  class Student {
  public:
      string name;
      int age;
  
      Student(string n, int a) {
          name = n;
          age = a;
      }
  
      void display() {
          cout << name << " is " << age << " years old." << endl;
      }
  };
  
  int main() {
      Student s1("Samayara", 21);
      s1.display();
      return 0;
  }
  // OUTPUT: Samayara is 21 years old.`
    },
  
    "destructor": {
      definition: "Destructor is a special method that is called automatically when an object goes out of scope to free memory/resources.",
      example: `// Destructor Example
  #include <iostream>
  using namespace std;
  
  class Demo {
  public:
      Demo() {
          cout << "Constructor Called" << endl;
      }
      ~Demo() {
          cout << "Destructor Called" << endl;
      }
  };
  
  int main() {
      Demo d;
      return 0;
  }
  // OUTPUT: Constructor Called
  // Destructor Called`
    },
  
    "encapsulation": {
      definition: "Encapsulation is bundling of data and methods together, with restricted direct access to data members (using private/protected).",
      example: `// Encapsulation Example
  #include <iostream>
  using namespace std;
  
  class Bank {
  private:
      double balance;
  public:
      void setBalance(double b) {
          if (b >= 0) balance = b;
      }
      double getBalance() {
          return balance;
      }
  };
  
  int main() {
      Bank b;
      b.setBalance(5000);
      cout << "Balance: " << b.getBalance() << endl;
      return 0;
  }
  // OUTPUT: Balance: 5000`
    },
  
    "abstraction": {
      definition: "Abstraction means hiding the implementation details and showing only the essential functionality.",
      example: `// Abstraction Example
  #include <iostream>
  using namespace std;
  
  class Shape {
  public:
      virtual void draw() = 0; // Pure virtual function
  };
  
  class Circle : public Shape {
  public:
      void draw() override {
          cout << "Drawing Circle" << endl;
      }
  };
  
  int main() {
      Shape* s = new Circle();
      s->draw();
      return 0;
  }
  // OUTPUT: Drawing Circle`
    },
  
    "inheritance": {
      definition: "Inheritance allows one class (child) to acquire properties/methods of another class (parent). Promotes reusability.",
      example: `// Single Inheritance Example
  #include <iostream>
  using namespace std;
  
  class Animal {
  public:
      void eat() {
          cout << "Eating..." << endl;
      }
  };
  
  class Dog : public Animal {
  public:
      void bark() {
          cout << "Barking..." << endl;
      }
  };
  
  int main() {
      Dog d;
      d.eat();
      d.bark();
      return 0;
  }
  // OUTPUT:
  // Eating...
  // Barking...`
    },
  
    "polymorphism": {
      definition: "Polymorphism means 'many forms'. It allows the same function name to behave differently depending on the object that calls it.",
      example: `// Runtime Polymorphism Example
  #include <iostream>
  using namespace std;
  
  class Animal {
  public:
      virtual void sound() {
          cout << "Some animal sound" << endl;
      }
  };
  
  class Dog : public Animal {
  public:
      void sound() override {
          cout << "Dog barks" << endl;
      }
  };
  
  int main() {
      Animal* a = new Dog();
      a->sound();
      return 0;
  }
  // OUTPUT: Dog barks`
    },
  
    "function overloading": {
      definition: "Function Overloading means defining multiple functions with the same name but different parameter lists.",
      example: `// Function Overloading Example
  #include <iostream>
  using namespace std;
  
  class Math {
  public:
      int add(int a, int b) {
          return a + b;
      }
      double add(double a, double b) {
          return a + b;
      }
  };
  
  int main() {
      Math m;
      cout << m.add(5, 10) << endl;
      cout << m.add(2.5, 3.5) << endl;
      return 0;
  }
  // OUTPUT:
  // 15
  // 6`
    },
  
    "operator overloading": {
      definition: "Operator Overloading allows redefining operators for user-defined classes.",
      example: `// Operator Overloading Example
  #include <iostream>
  using namespace std;
  
  class Complex {
  public:
      int real, imag;
      Complex(int r, int i) : real(r), imag(i) {}
      Complex operator+(Complex const &obj) {
          return Complex(real + obj.real, imag + obj.imag);
      }
  };
  
  int main() {
      Complex c1(3, 4), c2(1, 2);
      Complex c3 = c1 + c2;
      cout << "Result: " << c3.real << " + " << c3.imag << "i" << endl;
      return 0;
  }
  // OUTPUT: Result: 4 + 6i`
    },
  
    "friend function": {
      definition: "A Friend Function is not a member of the class but can access its private/protected members.",
      example: `// Friend Function Example
  #include <iostream>
  using namespace std;
  
  class Box {
  private:
      int width;
  public:
      Box(int w) : width(w) {}
      friend void printWidth(Box b);
  };
  
  void printWidth(Box b) {
      cout << "Width: " << b.width << endl;
  }
  
  int main() {
      Box b(10);
      printWidth(b);
      return 0;
  }
  // OUTPUT: Width: 10`
    },
  
    "virtual function": {
      definition: "A Virtual Function is a function in base class that can be overridden in derived class to achieve runtime polymorphism.",
      example: `// Virtual Function Example
  #include <iostream>
  using namespace std;
  
  class Base {
  public:
      virtual void show() {
          cout << "Base Class" << endl;
      }
  };
  
  class Derived : public Base {
  public:
      void show() override {
          cout << "Derived Class" << endl;
      }
  };
  
  int main() {
      Base* b = new Derived();
      b->show();
      return 0;
  }
  // OUTPUT: Derived Class`
    },
  
    "this pointer": {
      definition: "The 'this' pointer refers to the current object of the class. It is used to access current object's members.",
      example: `// this Pointer Example
  #include <iostream>
  using namespace std;
  
  class Demo {
  public:
      int x;
      Demo(int x) {
          this->x = x;
      }
      void display() {
          cout << "x = " << this->x << endl;
      }
  };
  
  int main() {
      Demo d(50);
      d.display();
      return 0;
  }
  // OUTPUT: x = 50`
    },
  
    "static members": {
      definition: "Static data members are shared by all objects of a class. They have a single memory allocation.",
      example: `// Static Member Example
  #include <iostream>
  using namespace std;
  
  class Counter {
  public:
      static int count;
      Counter() {
          count++;
      }
  };
  
  int Counter::count = 0;
  
  int main() {
      Counter c1, c2, c3;
      cout << "Count: " << Counter::count << endl;
      return 0;
  }
  // OUTPUT: Count: 3`
    }
  };
  
  // Search Functionality
  const searchBox = document.getElementById("searchBox");
  const resultContainer = document.getElementById("resultContainer");
  
  searchBox.addEventListener("input", () => {
    const query = searchBox.value.toLowerCase().trim();
  
    if (query === "") {
      resultContainer.innerHTML = `
        <h2>Welcome!</h2>
        <p>Type any OOP concept (Class, Object, Constructor, Polymorphism, etc.) to see its definition & example with output.</p>
      `;
      return;
    }
  
    let foundKey = null;
    for (let key in oopData) {
      if (key.includes(query) || query.includes(key)) {
        foundKey = key;
        break;
      }
    }
  
    if (foundKey) {
      resultContainer.innerHTML = `
        <h2>${foundKey.toUpperCase()}</h2>
        <p><b>Definition:</b> ${oopData[foundKey].definition}</p>
        <pre><code>${oopData[foundKey].example}</code></pre>
      `;
    } else {
      resultContainer.innerHTML = `
        <h2>Not Found</h2>
        <p>Oops! No information about "${query}". Try Class, Object, Constructor, Inheritance, Polymorphism, etc.</p>
      `;
    }
  });