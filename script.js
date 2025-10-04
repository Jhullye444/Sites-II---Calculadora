var num1 = null;
        var num2 = null;
        var operador = null;
        var resultado = null;
        var novaOperacao = false;

        function inserirNumero(numero) {
            var display = document.getElementById('display');
            
            if (novaOperacao) {
                display.textContent = numero;
                novaOperacao = false;
            } else {
                if (display.textContent === '0') {
                    display.textContent = numero;
                } else {
                    display.textContent = display.textContent + numero;
                }
            }
        }

        function inserirVirgula() {
            var display = document.getElementById('display');
            
            if (display.textContent.indexOf('.') === -1) {
                display.textContent = display.textContent + '.';
            }
        }

        function limpar() {
            document.getElementById('display').textContent = '0';
            num1 = null;
            num2 = null;
            operador = null;
            resultado = null;
            novaOperacao = false;
        }

        function apagarUltimo() {
            var display = document.getElementById('display');
            var textoAtual = display.textContent;
            
            var arrayTexto = textoAtual.split('');
            arrayTexto.pop();
            
            var novoTexto = arrayTexto.join('');
            
            if (novoTexto === '' || novoTexto.length === 0) {
                display.textContent = '0';
            } else {
                display.textContent = novoTexto;
            }
        }

        function definirOperacao(op) {
            var display = document.getElementById('display');
            
            if (num1 !== null && operador !== null && !novaOperacao) {
                calcular();
            }
            
            num1 = parseFloat(display.textContent);
            operador = op;
            novaOperacao = true;
        }

        function calcular() {
            if (num1 === null || operador === null) {
                return;
            }

            var display = document.getElementById('display');
            
            num2 = parseFloat(display.textContent);

            switch (operador) {
                case '+':
                    resultado = num1 + num2;
                    break;
                case '-':
                    resultado = num1 - num2;
                    break;
                case '*':
                    resultado = num1 * num2;
                    break;
                case '/':
                    if (num2 === 0) {
                        alert('Erro: Divisão por zero!');
                        limpar();
                        return;
                    }
                    resultado = num1 / num2;
                    break;
                default:
                    return;
            }

            display.textContent = resultado;

            adicionarAoHistorico(num1, operador, num2, resultado);

            num1 = resultado;
            num2 = null;
            operador = null;
            novaOperacao = true;
        }

        function adicionarAoHistorico(n1, op, n2, res) {
            var historicoDiv = document.getElementById('historico');
            
            var vazioMsg = historicoDiv.querySelector('.historico-vazio');
            if (vazioMsg) {
                vazioMsg.remove();
            }

            var simboloOperacao = op;
            if (op === '*') simboloOperacao = '×';
            if (op === '/') simboloOperacao = '÷';
            
            var textoOperacao = n1 + ' ' + simboloOperacao + ' ' + n2 + ' = ' + res;

            var item = document.createElement('div');
            item.className = 'historico-item';
            item.onclick = function() {
                copiarDoHistorico(res);
            };

            var texto = document.createElement('div');
            texto.className = 'historico-item-texto';
            texto.textContent = textoOperacao;

            var dica = document.createElement('div');
            dica.className = 'historico-item-dica';
            dica.textContent = 'Clique para copiar o resultado';

            item.appendChild(texto);
            item.appendChild(dica);

            historicoDiv.insertBefore(item, historicoDiv.firstChild);
        }

        function copiarDoHistorico(valor) {
            var display = document.getElementById('display');
            display.textContent = valor;
            
            num1 = null;
            num2 = null;
            operador = null;
            novaOperacao = false;
        }

        function limparHistorico() {
            var historicoDiv = document.getElementById('historico');
            historicoDiv.innerHTML = '<div class="historico-vazio">Nenhuma operação realizada</div>';
        }