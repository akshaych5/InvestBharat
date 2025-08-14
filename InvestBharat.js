let btn = document.querySelector(".btn button")
btn.addEventListener("click", (e) => {
    e.preventDefault()
    var a = document.querySelector(".amt input")
    var b = document.querySelector(".year input")
    var c = document.querySelector(".isa input")
    var d = document.querySelector(".ifd input")
    var e = document.querySelector(".isip input")
    let p = parseFloat(a.value)
    let y = parseFloat(b.value)
    let sa = parseFloat(c.value)
    var fd = parseFloat(d.value)
    let sip = parseFloat(e.value)
    let recomm=[]
    let saving = Math.round(parseFloat((p * sa * y) / 100));
    let savingsel = document.querySelector(".box1")
    recomm.push(saving);
    savingsel.innerHTML = `<img src="saving.png" width="350px" height="200px" alt="">
                    <h2>Savings Account</h2>
                    <h3>Invested Amount:${(p).toLocaleString('en-IN')}</h3>
                    <h3>Profit:${(saving).toLocaleString('en-IN')}</h3>
                    <h3>Total Amount:${(p + saving).toLocaleString('en-IN')}</h3>`
    const check1 = document.querySelector("#senioryes")
    const check2 = document.querySelector("#senioryno")
    const yes = check1.checked
    if (yes == true) {
        let z = 4 * y
        fd = fd + 0.5
        let fdcal = 1 + (fd / 400)
        let fdcalc = fdcal ** z
        let fdamt = Math.round(p * fdcalc)
        recomm.push(fdamt-p)
        let fdsel = document.querySelector(".box2")
        fdsel.innerHTML = `<img src="fd.png" width="350px" height="200px" alt="">
                    <h2>Fixed Deposit </h2>
                    <h3>Invested Amount:${(p).toLocaleString('en-IN')}</h3>
                    <h3>Profit:${(fdamt - p).toLocaleString('en-IN')}</h3>
                    <h3>Total Amount:${(fdamt).toLocaleString('en-IN')}</h3>`
    }
    else {
        let z = 4 * y

        let fdcal = 1 + (fd / 400)
        let fdcalc = fdcal ** z
        let fdamt = Math.round(p * fdcalc)
        recomm.push(fdamt-p)
        let fdsel = document.querySelector(".box2")
        fdsel.innerHTML = `<img src="fd.png" width="350px" height="200px" alt="">
                    <h2>Fixed Deposit </h2>
                    <h3>Invested Amount:${(p).toLocaleString('en-IN')}</h3>
                    <h3>Profit:${(fdamt - p).toLocaleString('en-IN')}</h3>
                    <h3>Total Amount:${(fdamt).toLocaleString('en-IN')}</h3>`
    }
    let r = sip / 1200
    let n = y * 12
    let sip1 = 1 + r
    let sip2 = ((sip1) ** n) - 1
    let sip3 = sip2 / r
    let sip_p1 = p / y;
    let sip_p2 = Math.round(sip_p1 / 12)
    let sipamt = sip_p2 * sip3 * sip1
    recomm.push(sipamt-p)
    let sipsel = document.querySelector(".box3")
    sipsel.innerHTML = `<img src="sip.png" width="350px" height="200px" alt="">
                        <h2>Systematic Investment Plan </h2>
                        <h3>Invested Amount:${(p).toLocaleString('en-IN')}</h3>
                        <h3>Profit:${Number((sipamt - p).toFixed(2)).toLocaleString('en-IN')}</h3>
                        <h3>Total Amount:${Number(sipamt.toFixed(2)).toLocaleString('en-IN')}</h3>`
    let ncsyear = Math.round(y / 5) * 5
    let ncsi = 7.7 / 100
    console.log(recomm[1])
    ncssel = document.querySelector(".g1")
    if (ncsyear <= 0) {
        ncssel.innerHTML = `<h2>National Saving Certificate(NCS)</h2>
                            <h3>Invested Amount: -----</h3>
                            <h3>Years: Not have sufficient years</h3>
                            <h3>Profit: -----</h3>
                            <h3>Total Amount: -----</h3>`
    }
    else {
        let amt=[]
        let t = ncsyear / 5
        var ncsp = p
        var ncsamt;
        var ncs1;
        for (let i = 1; i <= t; i++) {
            ncs1 = (1 + ncsi) ** 5
            ncsamt = ncsp * ncs1
            ncsp = ncsamt
            amt.push(ncsamt)

        }
        recomm.push(ncsamt-p)
        let getamt = amt.map(val => val.toFixed(2)).map(val => Number(val).toLocaleString('en-IN')).join(" + ")
        ncssel.innerHTML = `<h2>National Saving Certificate</h2>
                            <h3>Invested Amount:${(p).toLocaleString('en-IN')} </h3>
                            <h3>Years:${(ncsyear).toLocaleString('en-IN')}</h3>
                            <h3>Profit:${Number((ncsamt - p).toFixed(2)).toLocaleString('en-IN')}</h3>
                            <h3><b>Amount(after 5 year): ${(getamt).toLocaleString('en-IN')}</b></h3>
                            <h3>Total Amount:${Number((ncsamt).toFixed(2)).toLocaleString('en-IN')}</h3>`


    }
    let rbiyear = Math.round(y / 7) * 7
    let rbii = 7.7 + 0.35

    rbisel = document.querySelector(".g2")
    if (rbiyear <= 0) {
        rbisel.innerHTML = `<h2>RBI Floating Rate    Bonds</h2>
                            <h3>Invested Amount: -----</h3>
                            <h3>Years: Not have sufficient years</h3>
                            <h3>Profit: -----</h3>
                            <h3>Total Amount: -----</h3>`
    }
    else {
        let stop = rbiyear / 7

        var rbip = p
        var rbisix;
        var rbi1;
        var rbiamt;
        let arr = [];
        var count = 0
        for (let i = 1; i <= stop; i++) {
            rbi1 = rbip * rbii
            rbisix = rbi1 / 200
            arr.push(rbisix)
            count++;
            rbiamt = (rbisix * 2 * 7) + rbip
            rbip = rbiamt


        }
        recomm.push(rbiamt-p)
        let func1 = arr.map(val => val.toFixed(2)).map(val => Number(val).toLocaleString('en-IN')).join(" + ")
        rbisel.innerHTML = `<h2>RBI Floating Rate Bonds</h2>
                            <h3>Invested Amount:${(p).toLocaleString('en-IN')}</h3>
                            <h3>Years:${(rbiyear).toLocaleString('en-IN')}</h3>
                            <h3>Profit:${Number((rbiamt - p).toFixed(2)).toLocaleString('en-IN')}</h3>
                            <h3><b>Interest(every 6-months):${func1}</b></h3>
                            <h3>Total Amount: ${Number((rbiamt).toFixed(2)).toLocaleString('en-IN')}</h3>
                            `






    }
    let ppfyear = Math.round(y / 15) * 15
    let ppfi = 7.1 / 100
    let arr2=[]
    ppfsel = document.querySelector(".g3")
    if (ppfyear <= 0) {
        ppfsel.innerHTML = `<h2>Public Providient Fund (PPF)</h2>
                            <h3>Invested Amount: -----</h3>
                            <h3>Years: Not have sufficient years</h3>
                            <h3>Profit: -----</h3>
                            <h3>Total Amount: -----</h3>`
    }
    else {
        var principal = 0
        var addamt=p/ppfyear
        console.log(addamt)
        var ppfamt1 = 0
        if ((150000 * ppfyear) <= p) {
            var ter = ppfyear / 15
            for (let j = 1; j <= ter; j++) {
                for (let i = 1; i <= 15; i++) {
                    principal = principal + 150000
                    ppfamt1 = principal * ppfi 

                    principal = principal + ppfamt1

                }
                arr2.push(principal)
            }
        }


        else {
            var ter = ppfyear / 15
            for(let j=1;j<=ter;j++){
                for(let i=1;i<=15;i++){
                    principal=principal+addamt
                    ppfamt1=principal*ppfi
                    principal = principal + ppfamt1
                    
                    
                }
                arr2.push(principal)
                
            }
            
        }
        recomm.push(principal-p)
        let func2 = arr2.map(val => val.toFixed(2)).map(val => Number(val).toLocaleString('en-IN')).join(" + ")
        ppfsel.innerHTML = `<h2>Public Providient Fund (PPF)</h2>
                            <h3>Invested Amount:${(p).toLocaleString('en-IN')}</h3>
                            <h3>Years:${(ppfyear).toLocaleString('en-IN')}</h3>
                            <h3>Profit:${Number((principal - p).toFixed(2)).toLocaleString('en-IN')}</h3>
                            <h3><b>Amount(after 15 years):${func2}</b></h3>
                            <h3>Total Amount: ${Number((principal).toFixed(2)).toLocaleString('en-IN')}</h3>
                        `
    }
    let maxindex=0
    for(let i=0;i<6;i++){
        if(recomm[i]>recomm[maxindex]){
            maxindex=i
        }
    }
    let recommsel=document.querySelector(".result")
    if(maxindex==0){
        recommsel.innerHTML=`<h1>Your Investment Growth</h1>
        <h2>Scheme:Saving Account</h2>
        <hr>
        <h2>Years:${y}</h2>
        <hr>
        <h2>Invested Amount:${Number((p).toFixed(2)).toLocaleString('en-IN')}</h2>
        <hr>
        <h2>Profit:${Number((recomm[maxindex]).toFixed(2)).toLocaleString('en-IN')}</h2>
        <hr>
        <h2>Total amount:${(Number(recomm[maxindex]+p).toFixed(2)).toLocaleString('en-IN')}</h2>
        <hr>`
    }
    else if(maxindex==1){
        recommsel.innerHTML=`<h1>Your Investment Growth</h1>
        <h2>Scheme:Fixed Deposit</h2>
        <hr>
        <h2>Years:${y}</h2>
        <hr>
        <h2>Invested Amount:${Number((p).toFixed(2)).toLocaleString('en-IN')}</h2>
        <hr>
        <h2>Profit:${Number((recomm[maxindex]).toFixed(2)).toLocaleString('en-IN')}</h2>
        <hr>
        <h2>Total amount:${Number((recomm[maxindex]+p).toFixed(2)).toLocaleString('en-IN')}</h2>
        <hr>`
    }
    else if(maxindex==2){
        recommsel.innerHTML=`<h1>Your Investment Growth</h1>
        <h2>Scheme:Systematic Investment Plan</h2>
        <hr>
        <h2>Years:${y}</h2>
        <hr>
        <h2>Invested Amount:${Number((p).toFixed(2)).toLocaleString('en-IN')}</h2>
        <hr>
        <h2>Profit:${Number((recomm[maxindex]).toFixed(2)).toLocaleString('en-IN')}</h2>
        <hr>
        <h2>Total amount:${Number((recomm[maxindex]+p).toFixed(2)).toLocaleString('en-IN')}</h2>
        <hr>`
    }
    else if(maxindex==3){
        recommsel.innerHTML=`<h1>Your Investment Growth</h1>
        <h2>Scheme:National Saving Certificate</h2>
        <hr>
        <h2>Years:${ncsyear}</h2>
        <hr>
        <h2>Invested Amount:${Number((p).toFixed(2)).toLocaleString('en-IN')}</h2>
        <hr>
        <h2>Profit:${Number((recomm[maxindex]).toFixed(2)).toLocaleString('en-IN')}</h2>
        <hr>
        <h2>Total amount:${Number((recomm[maxindex]+p).toFixed(2)).toLocaleString('en-IN')}</h2>
        <hr>`
    }
    else if(maxindex==4){
        recommsel.innerHTML=`<h1>Your Investment Growth</h1>
        <h2>Scheme:RBI Floating Rate Bonds</h2>
        <hr>
        <h2>Years:${rbiyear}</h2>
        <hr>
        <h2>Invested Amount:${Number((p).toFixed(2)).toLocaleString('en-IN')}</h2>
        <hr>
        <h2>Profit:${Number((recomm[maxindex]).toFixed(2)).toLocaleString('en-IN')}</h2>
        <hr>
        <h2>Total amount:${Number((recomm[maxindex]+p).toFixed(2)).toLocaleString('en-IN')}</h2>
        <hr>`
    }
    else if(maxindex==5){
        recommsel.innerHTML=`<h1>Your Investment Growth</h1>
        <h2>Scheme:Public Providient Fund (PPF)</h2>
        <hr>
        <h2>Years:${ppfyear}</h2>
        <hr>
        <h2>Invested Amount:${Number((p).toFixed(2)).toLocaleString('en-IN')}</h2>
        <hr>
        <h2>Profit:${Number((recomm[maxindex]).toFixed(2)).toLocaleString('en-IN')}</h2>
        <hr>
        <h2>Total amount:${Number((recomm[maxindex]+p).toFixed(2)).toLocaleString('en-IN')}</h2>
        <hr>`
    }


})

