const ageinput = document.getElementById("ageinsert");
const buttonpress = document.getElementById("mybutton");
const result = document.getElementById("resulter");
let age;

buttonpress.onclick = function()
{
    age = ageinput.value;
    age = Number(age)

    if (age==26)
    {
        result.textContent = "Hi Mr. Justice. Do enjoy this easter egg (I'd make one for Gardner as well, but I don't know  his age :/)"
    }
    else if (age<18)
    {
        result.textContent = "Minors aren't welcome here. The Mines are that way -->"
    }
    else if (age>=18 && age<21)
    {
        result.textContent = "Can't drink yet"
    }
    else if (age>=21 && age<=30)
    {
        result.textContent = "Old enough to drink! Fireballs are that way ^"
    }
    else if (age>30 && age<75)
    {
        result.textContent = "Middle ages, good job."
    }
    else if (age>=75)
    {
        result.textContent = "Get off of here grandpa."
    }
    else
    {
        result.textContent = "How did you cause this?"
    }
}

