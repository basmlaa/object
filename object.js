const user = {
  firstName: "basmala",
  lastName: "walid",
  age: "15",
  role:"student",
  introduce: function() {
    console.log( "welcome"+ " "+this.firstName + " " + this.lastName);
    console.log( "my age"+ " "+this.age );
    console.log( "role"+ " "+this.role );
  },
  fuulName: function() {
    console.log( this.firstName + " " + this.lastName);
     },
  updaterole(newrole){
    this.role = newrole;
}
};

user.introduce();
user.fuulName();
user.updaterole("Developer");
console.log(user.role);



