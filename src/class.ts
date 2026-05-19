// example of creating a calss  
// adding a method to the class object
// class User {
//     name: string
//     age : number
//     gender: string
    
//     constructor(name:string,age:number, gender: string){
//         this.name = name, 
//         this.age = age, 
//         this.gender = gender
//     }  

//     getMessage(gretting:string){
//          const message = `${gretting} the first name is ${this.name}.my age is ${this.age}, my gender is ${this.gender}` 
//          console.log(message)
//     }

// } 

// const user1 = new User("golu", 28, "Male") 
// const user2 = new User("saurabh",26,"female") 
// const user3 = new User("ankit", 27,"female")  

// user1.getMessage("good morning")

// console.log(user1) 
// console.log(user2) 
// console.log(user3) 
// console.log("testing")   

// type objType = {
//     name: string 
//     salary: number
//     basLocation : string 
//     isEligible : boolean, 
//     hikePercentage:number
// }

// adding sorthand inilization 

// class Employ { 
//     constructor(
//         public name:string , 
//         private salary: number , 
//         public basLocation :string ,  
//         public isEligible : boolean,  
//         public hikePercentage: number,
//         public readonly empId:number 
//     )  {}

//     getEmpSalary(){
//         if(this.isEligible){ 
//             return (this.salary * this.hikePercentage / 100) + this.salary
//         } 
//         return this.salary 
//     }    
// } 

// const emp = new Employ("golu", 1000, "amba", false, 20, 2000) 
// console.log(emp.getEmpSalary()) 
// console.log(emp.empId) 
 
// using inheritance
 
// class Person {  
//      name:string 
//      age : number 
//      gender: string

//      constructor(name:string,age:number,gender: string){
//         this.name = name
//         this.age = age
//         this.gender = gender
//      } 
      
//      showAge(){
//          console.log(this.age)
//      } 
// } 

// class Employ extends Person {
//      salary: number  
//      bonus: number  
     
//      constructor(name:string, age: number, gender: string, salary: number, bonus: number){ 
//          super(name,age,gender) 
//          this.salary = salary  
//          this.bonus = bonus
//      } 

//     getFullSalary (){
//         const fullSalary =  this.salary  + this.bonus  
//         console.log(fullSalary)
//     }
     
// } 

// const emp = new Employ ("golu",20,"male", 200, 300) 
// emp.showAge()  
// console.log(emp.gender)   
// emp.getFullSalary() 


// class Person {  
//      name:string 
//      private age : number | null = null
//      gender: string

//      constructor(name:string,age:number,gender: string){
//         this.name = name
//         this.age = age
//         this.gender = gender
//      }   
     
//      get getAge(){
//          if(this.age !== null){
//             return `person age is ${this.age}`
//          } 
//          throw new Error(`age must be a number`) 
         
//      } 
     
//      set setAge(userAge:number){
//         if( userAge > 0){ 
//             this.age = userAge 
//         }else{
//             throw new Error("user age should be greater than 0")
//         }
     
//      } 
// }   


// const person = new Person("golu", 20, "male") 
// person.setAge = 10
// console.log(person.getAge) 
 
// exmpale of static method and property  
 
// class Product { 
//      name : string 
//      price : number 
//      static count : number = 0 
      
//      constructor(name:string, price: number){
//          this.name = name 
//          this.price = price 
//          Product.count ++  
//      } 
     
//      getNameAndPrice(){
//          console.log(`product name ${this.name} product price ${this.price}`)
//      } 

//      static getCount(){
//         console.log(`this count ${this.count}`)
//      }
// } 

// const obj1 = new Product("golu", 20)  
// const obj2 = new Product("ram", 20)

// Product.getCount()  

// abstract class   
// abstract class Employ {  
//      firstName : string 
//      lastName : string 

//     abstract getSalary(): number  
     
//      constructor(fn:string , ln:string){
//         this.firstName = fn 
//         this.lastName = ln 
//      } 
// } 

// class PermanentEmploy extends Employ {   
//     monthlySalary : number
//     constructor(fn:string, ln:string, salary: number ){
//         super(fn, ln) 
//         this.monthlySalary = salary
//     } 
//     getSalary (){
//         return this.monthlySalary * 12  
//     }   
// }   

// class ContractEmploy extends Employ{
//     hourlySalary: number 
//     constructor(fn:string, ln: string, salary:number ){ 
//          super(fn,ln) 
//          this.hourlySalary = salary
         
//     } 
//     getSalary(): number {
//         return this.hourlySalary *  12
//     }
// } 

// const pmEmploy = new PermanentEmploy("golu","pandey",1200) 
// console.log(pmEmploy.getSalary()) 
// console.log(pmEmploy.monthlySalary)

// const cmEmploy = new ContractEmploy("ram", "kumar", 1000) 
// console.log(cmEmploy.getSalary()) 

// private constructructor and singlatic 

// class Person {  
//      firstName:string
//      lastName : string 
//      static _instance:Person
//      private constructor(firstName:string, lastName: string){ 
//          this.firstName = firstName 
//          this.lastName = lastName 
//      } 

//      static createConstructor(firstName: string, lastName:string){
//          if(Person._instance){
//            return Person._instance 
//          } 
//          Person._instance =  new Person(firstName, lastName) 
//          return Person._instance
//      }
// } 

// const person1 = Person.createConstructor("golu", "pandey") 
// console.log(person1) 

// const person2 = Person.createConstructor("ved", "kumar") 
// console.log(person2) 

// interface User { 
//      firstName:string 
//      lastName:string  
     
//      getFullName ():string 
//      getMessage():void 
// } 

// class Person implements User {   
//     firstName: string 
//     lastName: string 

//     constructor(fn:string,  ln:string){
//         this.firstName = fn  
//         this.lastName = ln 
//     } 

//     getFullName(): string {
//         return this.firstName + this.lastName 
//     } 

//     getMessage(): void {
//         console.log(`hello person ${this.getFullName()}`)
//     }
     
// } 

// class  Admin implements User { 
//      firstName: string  
//      lastName: string 
      
//      constructor(fn:string, ln:string){
//         this.firstName = fn 
//         this.lastName = ln  
//      }  

//      getFullName(): string {
//          return this.firstName + this.lastName 
//      } 

//      getMessage(): void {
//         console.log(`hellow admin ${this.getFullName()}`)
//      }
// } 

// const person = new Person("golu","pandey") 
// const admin = new Admin("deepak","pandey") 

// function greetingMsg(user:User):void{
//     user.getMessage()
// } 
 
// greetingMsg(person) 
// greetingMsg(admin)  

// readonly and optional 

// interface User { 
//      firstName:string 
//      lastName:string  
//      readonly country : string 
//      gender? : string
//      getFullName ():string 
//      getMessage():void 
// } 

// class Person implements User {   
//     gender?: string = "Male"
//     country: string  = "inida"
//     firstName: string 
//     lastName: string 

//     constructor(fn:string,  ln:string, gender:string){
//         this.firstName = fn  
//         this.lastName = ln  
//         this.gender = gender
//     } 

//     getFullName(): string {
//         return this.firstName + this.lastName 
//     } 

//     getMessage(): void {
//         console.log(`hello person ${this.getFullName()}`)
//     }
// }  
 
// const person = new Person("golu","pandey","male")   
// person.getFullName() 

// example of interface  as a function type 

// type sumNum = (num1:number, num2: number) => number 
// interface sumInterFace  {
//     (num1:number, num2:number):number
// }  
// const sumOfTwoNumber:sumInterFace = (num1:number, num2: number) => num1 + num2
// con 

// example of intersection type
// type stringOrNumber = string | number  
// type  booleanOrNumber = boolean | number  

// type myType = stringOrNumber &  booleanOrNumber 
 
// let x: myType = 10 
// console.log(x) 

// interface user {
//     name: string 
//     age: number 
// } 

// interface admin {
//     name:string, 
//     role: string
// } 

// type AdminUser = user & admin 

// let user: AdminUser = { 
//      name: "golu" , 
//      role: "admin", 
//      age: 21
// }  
// console.log(user)  
 
// useCaase of inteeface 

// const processOrder = (order:Order & {status:string}) => { 
    
//     console.log(order.id, order.items, order.status)

// } 

// interface Order {
//      id: number, 
//      items: string[]
// }  
// const order = {
//     id:20, 
//     items:["grocery","items","golu"], 
//     status:"active"
// } 
// processOrder(order)  

// example of types gurd  
// class Animal{ 
//     makeSound(){
//         console.log("genric animal sound")
//     }
// } 
// class Dog extends Animal { 
//      bark(){
//         console.log("dog is barking")
//      }
// }  
 
// function makesoundCreature(creature: Animal){
//      if(creature instanceof Dog){
//         creature.bark()
//      }else{
//         creature.makeSound()
//      }
// } 

// let animal = new Animal() 
// let dog = new  Dog() 

// makesoundCreature(dog)

// exmple of typegurd using objec and function 
 
// interface User{ 
//      name: string, 
//      email?: string
// } 

// function userMessage(user:User){ 
//      if("email" in user){
//          console.log(`name is ${user.name} email is ${user.email}`)
//      }else{ 
//          console.log(`name is ${user.name}`)
//      }
// }   

// userMessage({name:"golu"}) 

// example of discrementded typeGurd  
 
// interface circule { 
//     type: "circule",  
//     redious :number  
// } 

// interface squire {
//     type : "sequire" 
//     length : number 
// }  

// type Shape = circule | squire

// function calculateShape(shape:Shape){
//     switch(shape.type){ 
//         case('circule'):
//          console.log(shape.redious * shape.redious * 3.14)  
//          break 
//         case("sequire"): 
//          console.log(shape.length * shape.length) 
//          break 
//     }
// } 

// calculateShape({type:"circule", redious:20}) 
// calculateShape({type: "sequire", length: 10}) 

// example of typecasting property  

// const inputElement = document.getElementById("inputElement")! as HTMLInputElement 
// // inputElement!.value  
// inputElement.value  = "golu" 

// example of index in type script  
// interface Product { 
//     id: number,  
//     name: string, 
//     [props: string] : string | number
// }  

// const product1 : Product  = { 
//      id: 1, 
//      name : "golu pandey", 
//      color:  "red", 
//      price : "123"
// } 

// const product2 : Product  = { 
//      id : 2 , 
//      name : "saurabh", 
//      price :  "123", 
//      color: "red"
// }  

// console.log(product1) 
// console.log(product2) 

// second exmaple 
 
// interface setting { 
//     [props:string] : string | number | boolean 
// } 

// const mySetting = { 
//     darkMode: true, 
//     fontSize: 16, 
//     customeThem : "pink"
// } 
// console.log(mySetting)

// third exmaple 
 
// interface User{   
//     name : string, 
//     [props : string ] : any
// } 

// const user : User[] = [ 

//     { 
//         name: "golu", 
//         age : 24,  
//         class : 21
//     } , 
//     { 
//         name: "saurabh", 
//         age: 25,  
//         class: 2, 
//         subject: "hindi"
//     }, 
//     {
//         name: "ankit", 
//         age: 25, 
//         class: 3, 
//         subject: "english"
//     }
    
// ] 
// console.log(user) 
 
// exmaple of function overriding   

// type  stringOrNumber = string | number  
// function addition (a:number ,b:number): number 
// function addition (a: string, b: number): string 
 
// function addition( a: stringOrNumber,  b:stringOrNumber){
//      if(typeof a  === "string" || typeof b === "string"){ 
//          return  a.toString() + b.toString()
//      } 
//      return a + b 
// } 

// // addition(1,2)  
// addition("golu",1)

// example of genric element  
// function identity<T>(value:T):T{ 
//      console.log(value)
//      return value
// }

// identity<number>(20) 
// identity<string>("golu")
 
// example two  
// function swap<T>(arr: T[], index1: number, index2: number): T[] { 
//     if(index1 >= arr.length || index2 >= arr.length){
//         throw new Error ("index is not less than length")
//     }
//     [arr[index1]!, arr[index2]!] = [arr[index2]!, arr[index1]!];
//     return arr;
// }

// console.log(swap([1, 2, 3], 0, 2)) 

// example 3  
// let num:Array<number> = [1,2,3,4 ]  
// console.log(num)   

// example 4 

// const promise:Promise<number>  = new Promise((resolve,reject) => {
//      setTimeout(() => {
//         resolve(100)
//      }, (100));
// }) 

// promise
// .then(e => console.log(e))
// .catch(error => console.log(error)) 

// new example  
 
// function swap<T>(arr:T[], index1: number , index2:number): T[]{
//       if(
//         index1 < 0  || index1 >=  arr.length ||
//         index2 < 0  ||  index2 >= arr.length 
//       ){
//          throw new Error("invalid index")
//       }
//       [arr[index1]!,arr[index2]! = arr[index2]!, arr[index1]!] 
//       return arr
// }  

// console.log(swap([1,2,3],0,2)) 

// example of multiple genric and constrant type  
 
// function combine<T extends object,U extends object>(obj1:T, obj2:U){   
//     return Object.assign(obj1,obj2)
// } 
// const combinedObject  = combine({name: "golu", age: 25},{name: "saurabh", age: 25})  
// console.log(combinedObject) 

// the key of constrant  
// function getProopValue<T extends  object , U extends keyof T>(obj:T, key: U){ 
//      return obj[key]
// } 

// const value  =  getProopValue({name: "golu", age: 25, gender: "male"}, "name")  
// console.log(value)
 
// example of genric class  
 
// interface  Book { 
//     name: string,  
//     page: number, 
//     price: number
// } 

// interface Cloths {  
//     name: string , 
//     color : string, 
//     price: number
// }
 
// class GetList<T>{ 
//       private items:T[] = [] 
       
//       addItem(item:T){ 
//         this.items.push(item)
//       } 
       
//       getItem(){
//         return this.items
//       }
    
// } 

// const getProduct = new GetList<Book >()  
// getProduct.addItem({
//     name: "ramayn", 
//     page: 100, 
//     price: 20, 
// })  

// console.log(getProduct.getItem())  

// const cloths = new GetList<Cloths>() 
// cloths.addItem({
//     name: "Rimend",  
//     color: "blue", 
//     price: 20
// }) 
 
// console.log(cloths.getItem()) 

// const addingClothsOneByOne  = new GetList<string>() 
// addingClothsOneByOne.addItem("golu") 
// addingClothsOneByOne.addItem("apndey") 
// addingClothsOneByOne.addItem("hello") 

// console.log(addingClothsOneByOne.getItem())  

// example of partial setting 
  
// interface  UserSetting  { 
//      username : string, 
//      email : string ,  
//      darkMode : boolean,  
//      language: string
// }  

// const user: UserSetting = {
//      username :  "goluPndey",  
//      email : "golu.g.pandey@outlook.com",  
//      darkMode: true, 
//      language: "english"
// }
 
// function updateUserSetting(partialSetting:Partial<UserSetting>){ 
//      user.darkMode  = partialSetting.darkMode!  
//      user.language = partialSetting.language!
// } 

// const newSetting = { 
//     darkMode : true,
//     language: "fr"
// }  

// updateUserSetting(newSetting) 

// expense tracker project   

const paymentSelect = document.getElementById("paymentSelect")! as HTMLSelectElement
const descInput = document.getElementById("description")! as HTMLInputElement
const inputAmount =document.getElementById("expenseAmount")! as HTMLInputElement 
const addBtn  = document.getElementById("addBtn")! as HTMLButtonElement   

const debitContainer = document.getElementById("debitContainer")! as HTMLDivElement
const creditContainer = document.getElementById("craditContainer")! as HTMLDivElement 
const  expensePrice = document.getElementById("expensePrice")! as HTMLParagraphElement

type paymentMethod = `cradit` | "dabit" 
class Expense { 
     static count  =  0  
     id: number  
     payment :  paymentMethod = "dabit"
     description :string  
     amount: number  
     
     constructor(payment: paymentMethod, description: string, amount:number){
          this.id =  ++Expense.count;
          this.payment = payment;  
          this.description = description;  
          this.amount = amount; 
     } 
 
}  

let expenseList: Expense[] = []  


const onClickdeleteExpense = (id: number) => {
      expenseList = expenseList.filter((obj) => obj.id !== id) 
      localStorage.setItem("expenseList", JSON.stringify(expenseList)) 
      displayExpense()
} 

const getTotalAmount = ():number => {
      return expenseList.reduce((total, obj) => { 
           if(obj.payment === "dabit") {
               total += obj.amount
           }else{
               total -= obj.amount
           } 
          return total
      }, 0)
}  

const displayTotalAmount = (): void => { 
      const  totalAmount = getTotalAmount()   
      console.log(totalAmount)
      expensePrice.textContent=  totalAmount.toString()
 }




const displayExpense = () => {   
     debitContainer.textContent =  ""  
     creditContainer.textContent = ""
     let storedList = localStorage.getItem("expenseList")  
     
     if(storedList){
          expenseList = JSON.parse(storedList)
     }else{
          expenseList = []
     }
        
      for (let obj of expenseList){  
           
          const  {description, amount, id, payment} = obj 
          const container =  payment === "cradit" ? creditContainer : debitContainer

          const  expenseDiv = document.createElement("div") 
          expenseDiv.classList.add("expense-div")   
          container?.appendChild(expenseDiv)
          
          const expenseDetails = document.createElement("div") 
          expenseDetails.classList.add("expense-details")  
          expenseDiv.appendChild(expenseDetails) 
          
          const expenseName = document.createElement("h2") 
          expenseName.textContent = description 
          expenseDetails.appendChild(expenseName) 
          
          const expenseAmount = document.createElement("p") 
          expenseAmount.textContent = amount.toString() 
          expenseDetails.appendChild(expenseAmount) 
           
           const deleteExpense = document.createElement("button") 
           deleteExpense.onclick = ():void => {
                onClickdeleteExpense(id)
           } 
           deleteExpense.classList.add("delete-btn") 
           deleteExpense.textContent = "delete" 
           expenseDiv.appendChild(deleteExpense)
          
      } 

      displayTotalAmount()
     
} 


addBtn.addEventListener("click", (e) => { 
     e.preventDefault()  
     const selectValue  = paymentSelect.value  === "cradit" ? "cradit" : "dabit" 
     if(!selectValue) return 
     const descriptionVal  = descInput.value  
     if(!descriptionVal) return  
     const inputAmountValue = parseInt(inputAmount.value) 
     if(!inputAmountValue) return  

     const expenseObject  = new Expense(selectValue, descriptionVal, inputAmountValue)  
     expenseList.push(expenseObject) 
     localStorage.setItem("expenseList", JSON.stringify(expenseList)) 
     console.log(localStorage.getItem("expenseList"))
     displayExpense() 
     descInput.value = "" 
     inputAmount.value = ""   
     paymentSelect.selectedIndex = 0
})  

displayExpense()


 























 






