let usuario = prompt("Qual seu usuario?")
let senha = parseInt(prompt("Qual sua senha?"))
let n = ""
let texto = ""
if(usuario === "admin" && senha === 1234 ){
    alert("Seja bem vindo!")
    let opcao = parseInt(prompt("1-tabuada \n2-estação do ano \n3-multiplos de 2, 3 e 10 \n4-numeros pares até N \n5-somar todos os numeros até N e sua media \n6-calculadora de 2 valores \n7-sair"))
    for(opcao; opcao !== 7;){
        texto = ""
        n = ""
        switch(opcao){
            case 1:
                let tabuada = parseInt(prompt("De qual numero você quer a tabuada?"))
                alert(`${tabuada} x 1 = ${tabuada * 1} \n${tabuada} x 2 = ${tabuada * 2} \n${tabuada} x 3 = ${tabuada * 3} \n${tabuada} x 4 = ${tabuada * 4} \n${tabuada} x 5 = ${tabuada * 5} \n${tabuada} x 6 = ${tabuada * 6} \n${tabuada} x 7 = ${tabuada * 7} \n${tabuada} x 8 = ${tabuada * 8} \n${tabuada} x 9 = ${tabuada * 9} \n${tabuada} x 10 = ${tabuada * 10} \n`)
                opcao = parseInt(prompt("1-tabuada \n2-estação do ano \n3-multiplos de 2, 3 e 10 \n4-numeros pares até N \n5-somar todos os numeros até N e sua media \n6-calculadora de 2 valores \n7-sair"))
                break
            case 2:
                let mes = parseInt(prompt("Qual mês (seu numero) você quer saber?"))
                switch(mes){
                    case 12:
                    case 1:
                    case 2:
                        alert(`O mês ${mes} é verão`)
                        break
                    case 3:
                    case 4:
                    case 5:
                        alert(`O mês ${mes} é outono`)
                        break            
                    case 6:
                    case 7:
                    case 8:
                        alert(`O mês ${mes} é inverno`)
                        break
                    case 9:
                    case 10:
                    case 11:
                        alert(`O mês ${mes} é primavera`)
                        break
                    default:
                        alert("Mes não encontrado!")   
                        break                
                }
                opcao = parseInt(prompt("1-tabuada \n2-estação do ano \n3-multiplos de 2, 3 e 10 \n4-numeros pares até N \n5-somar todos os numeros até N e sua media \n6-calculadora de 2 valores \n7-sair"))
            case 3:
                n = parseInt(prompt("Qual o valor de N?"))
                let i = 1
                while(i <= n){
                    if(i % 2 === 0 && i % 3 === 0 && i % 10 === 0){
                        texto = texto + `${i} é multiplo de 2, 3 e 10 \n`
                    }else if(i % 2 === 0 && i % 3 === 0){
                        texto = texto + `${i} é multiplo de 2 e 3 \n`
                    }else if(i % 2 === 0 && i % 10 === 0){
                        texto = texto + `${i} é multiplo de 2 e 10 \n`
                    }else if(i % 3 === 0 && i % 10 === 0){
                        texto = texto + `${i} é multiplo de 3 e 10 \n`
                    }else if(i % 2 === 0){
                        texto = texto + `${i} é multiplo de 2 \n`
                    }else if(i % 3 === 0){
                        texto = texto + `${i} é multiplo de 3 \n`
                    }else if(i % 10 === 0){
                        texto = texto + `${i} é multiplo de 10 \n`
                    }
                    i++

                }
                alert(texto)
                opcao = parseInt(prompt("1-tabuada \n2-estação do ano \n3-multiplos de 2, 3 e 10 \n4-numeros pares até N \n5-somar todos os numeros até N e sua media \n6-calculadora de 2 valores \n7-sair"))
                break
            case 4:
                n = parseInt(prompt("Qual o valor de N?"))
                for(let v1 = 1; v1 <= n; v1++){
                    if(v1 % 2 === 0){
                        texto = texto + `${v1} é par \n`
                    }
                }
                alert(texto)
                opcao = parseInt(prompt("1-tabuada \n2-estação do ano \n3-multiplos de 2, 3 e 10 \n4-numeros pares até N \n5-somar todos os numeros até N e sua media \n6-calculadora de 2 valores \n7-sair"))
                break  
            case 5:
                let soma = 0
                n = parseInt(prompt("Qual o valor de N?"))
                for(let v1 = 1; v1 <= n; v1++){               
                    soma = soma + v1
                }
                alert(`A soma é ${soma}`)
                alert(`Média = ${soma/n}`)
                opcao = parseInt(prompt("1-tabuada \n2-estação do ano \n3-multiplos de 2, 3 e 10 \n4-numeros pares até N \n5-somar todos os numeros até N e sua media \n6-calculadora de 2 valores \n7-sair"))
                break
            case 6: 
                let valor1 = parseFloat(prompt("Qual o primeiro valor?"))
                let valor2 = parseFloat(prompt("Qual o segundo valor?"))
                let operacao = prompt("Qual Ã© a operaÃ§Ã£o (+,-,*,/,%)")
                switch(operacao){
                    case "+":
                        alert(`A soma dos valores é ${valor1 + valor2}`)
                        break
                    case "-":
                        alert(`A subtração dos valores é ${valor1 - valor2}`)
                        break
                    case "*":
                        alert(`A multiplicação dos valores é ${valor1 * valor2}`)
                        break 
                    case "/":
                        alert(`A divisão dos valores é ${valor1 / valor2}`)
                        break 
                    case "%":
                        alert(`O resto da divisão dos valores é ${valor1 % valor2}`)
                        break
                    default:
                        alert("Operação não encontrada")
                        break      
                }
                opcao = parseInt(prompt("1-tabuada \n2-estação do ano \n3-multiplos de 2, 3 e 10 \n4-numeros pares até N \n5-somar todos os numeros até N e sua media \n6-calculadora de 2 valores \n7-sair"))
                break
            default:
                alert("Operção não encontrada!")    
        }
    }
}else{
    alert("Acesso negado!!!")
}
alert("Obrigado pela preferencia, volte sempre!")