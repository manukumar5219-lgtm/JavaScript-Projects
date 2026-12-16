
var arr = [
    {
        team:'CSK',
        primary: 'yellow',
        secondary:'green'

    },
     {
        team:'RCB',
        primary: 'red',
        secondary:'black'

    },
     {
        team:'MI',
        primary: 'blue',
        secondary:'gold'

    }, {
        team:'KKR',
        primary: 'purple',
        secondary:'gold'

    }, {
        team:'SRH',
        primary: 'orange',
        secondary:'black'

    },

]

var btn = document.querySelector('button')
var h = document.querySelector('h1')

btn.addEventListener('click',function(){
    var num = Math.floor(Math.random()*arr.length)
    // console.log(arr[num]);
    var winner = arr[num]
    console.log(winner);
    h.innerHTML=winner.team
    h.style.backgroundColor=winner.primary
    h.style.color=winner.secondary

})