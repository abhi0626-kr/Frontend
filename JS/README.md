What is a variable?
    In JS, It contains three types of Variable.
    1.var --> Function level Code(Gobal variable)
        Declare it --> yes
        Assign it --> yes
        Redeclare it --> yes
        ReAssign it --> yes

        eg:- 
           line 5..  var x =5;
           line 26.. var x = "Max"; --> It allow to redeclare.


    2.let --> Block level code(Local variable)
        Declare it --> yes
        Assign it --> yes
        Redeclare it --> No
        ReAssign it --> yes

        eg:-
            line 6..  let y = 6;
            line 26.. let y = "Abhi" --> It's allowed "error".

    3.const --> Block level code(Local variable)
        Declare it --> yes
        Assign it --> yes
        Redeclare it --> No
        ReAssign it --> No

        eg:-
            line 6..  const z = 26;
            line 26.. const z = "KR" --> It's not allowed "error".

        Const value can not be change, but the const properities can be change.
            eg:-
                const x = {
                           Age = 20; --> The Age can be change, the word "Age" is properity here.
                           Name = "Abhishek";
                           Blood Group = "B+"; 
                }


2. These are the out console types and output types:-
    document.write()
    document.getElementById()
    window.print()
    console.log()
    console.warm()
    console.table()

3. Use strict key word?
    "Use Strict" key word is used to avoid some variable asigning hosting rules.

    What is Hosting?
    
        eg:-
            1. console.log(a); // undefined
               var a = 10;

            2. console.log(a); // undefined
               var a = 10;
               console.log(a); // 10

            3. var a; // declaration is hoisted to the top
               console.log(a); // a exists, but no value assigned yet -> undefined
               a = 10; // assignment happens here, in order