# Instalação do PhaseSlip 1.0.5

O PhaseSlip tem três edições. Uma compra vale para todas, e a mesma chave paga ativa cada uma. Cada edição tem o seu download. Uma chave de avaliação grátis também abre as três (10 dias, 20 no LUNA):

1. **PhaseSlip para Ableton Live**: o kit `PhaseSlip-Live-1.0.5.zip`, com o pacote de extensão `PhaseSlip-1.0.5.ablx`, a pasta do Remote Script, os scripts de instalação, o `LICENSE` e o `README`.
2. **PhaseSlip Standalone**: o instalador `PhaseSlip-Standalone-1.0.5-setup.exe`, para Windows. No Mac, `PhaseSlip-Standalone-1.0.5-mac-arm64.zip` (Apple silicon) ou `PhaseSlip-Standalone-1.0.5-mac-x64.zip` (Intel).
3. **PhaseSlip para LUNA**: o arquivo `PhaseSlip-LUNA-1.0.5.lunaaddon`, para o Add On.

Cada edição se ativa no seu painel ou na sua janela: cole a chave paga uma vez em cada edição que você usa. A chave de avaliação funciona do mesmo jeito, e cada edição conta os seus dias. Cada chave vale em um computador só. Para levar a chave para outro computador, escreva para o vendedor.

Cada edição também tem o seu canal de atualização: o standalone se atualiza pelo próprio instalador, e o Live e o LUNA avisam quando sai uma versão nova.

## PhaseSlip para Ableton Live

Para usar o Ableton Live no Windows, você precisa de três componentes:

1. O pacote de extensão **`PhaseSlip-1.0.5.ablx`**, usado pelo Ableton Live 12 Suite Beta.
2. O **Remote Script em Python**, que grava os deslocamentos no Set do Live.
3. A **chave do PhaseSlip**, que é ativada no painel dele.

Para aplicar mudanças no Windows, instale primeiro o Remote Script e depois o pacote de extensão. Depois, ative a chave no painel do PhaseSlip.

> Feche o Ableton Live antes de executar o instalador ou de alterar a pasta de Remote Scripts. Reinicie o Live depois, para que ele reindexe as Superfícies de Controle disponíveis.

### Requisitos

- Ableton Live 12 Suite Beta em Windows
- O kit `PhaseSlip-Live-1.0.5.zip`
- Permissão de escrita na *User Library* do Ableton Live
- A chave do PhaseSlip, para ativar no painel do PhaseSlip
- Nenhuma instalação externa de Python: o Remote Script roda no interpretador que vem com o Live

O painel e a extensão falam pelo loopback da própria máquina. Não abra a porta UDP 18090 no firewall e não exponha o painel à rede.

### Passo 1: Instalar o Remote Script

O Remote Script vai para a pasta de *Remote Scripts* da *User Library* do Live.

#### Instalação automática

Descompacte o `PhaseSlip-Live-1.0.5.zip` e execute `Install-PhaseSlip.cmd` (ou `Install-PhaseSlip.ps1` com o PowerShell). Com o Live fechado, ele também instala o pacote da extensão, e o Passo 2 só é preciso quando o Live estava aberto durante a instalação.

O instalador copia os arquivos para:

```text
<User Library>\Remote Scripts\PhaseSlip
```

O instalador procura a *User Library* do Live na pasta Documentos do seu usuário (`Documents\Ableton\User Library`). Quando ela fica em outro lugar, o instalador para e diz onde procurou. Rode de novo passando a pasta:

```powershell
.\Install-PhaseSlip.ps1 -UserLibrary "C:\Caminho\Para\User Library"
```

O Live mostra o caminho dela em `Preferências > Library`.

Versões antigas e arquivos residuais são limpos antes da cópia. Arquivos `.log` e a pasta `logs` são preservados. O instalador também remove as pastas antigas do Remote Script, `Phase_Align` e `PhaseAlign`.

#### Instalação manual

Use este método quando o instalador não conseguir escrever no destino.

1. Abra a pasta de *Remote Scripts* da *User Library* do Live:

```text
<User Library>\Remote Scripts
```

O Live mostra o caminho da *User Library* em `Preferências > Library`.

2. Crie a pasta `PhaseSlip`, se ela ainda não existir.
3. Copie estes quatro arquivos para dentro dela (`recorte_wav.py` cuida dos fades lineares de 3 ms nas bordas dos clips refeitos; cópias antigas sem ele continuam aplicando, só que sem fades):

```text
__init__.py
phase_align.py
aplicar_lote.py
recorte_wav.py
```

4. Confirme a estrutura final:

```text
Remote Scripts/
|-- PhaseSlip/
    |-- __init__.py
    |-- phase_align.py
    |-- aplicar_lote.py
    `-- recorte_wav.py
```

Não crie uma segunda pasta dentro de `PhaseSlip`.

#### Configurar a Superfície de Controle no Live

1. Abra o Ableton Live 12 Suite Beta.
2. Abra as **Preferências** (`Ctrl+,`).
3. Vá em `Link, Tempo & MIDI`.
4. Abra `Control Surface`.
5. Selecione `PhaseSlip`.
6. Deixe `Input` e `Output` como `None`.

O Remote Script não precisa de entrada nem de saída MIDI.

### Passo 2: Instalar o pacote de extensão

1. Localize `PhaseSlip-1.0.5.ablx` no kit do Live.
2. Abra o arquivo com o Ableton Live, por exemplo dando duplo clique e escolhendo o Live, ou arrastando-o para dentro da janela do Live.
3. Confirme a instalação que o Live apresenta.
4. Não renomeie nem modifique o arquivo `.ablx`.

O Live não instala uma extensão por cima da antiga. Para atualizar no Windows, feche o Live e rode o instalador do kit, que faz a troca. Para atualizar à mão ou no Mac, abra `Preferências > Extensions`, abra o PhaseSlip e aperte **Uninstall** antes, depois abra o `.ablx` novo e reinicie o Live.

Se o Live não abrir o arquivo, confira se ele foi descompactado por inteiro e se ainda tem a extensão `.ablx`.

### Passo 3: Ativar a sua chave

No Live, a chave é ativada no próprio painel do PhaseSlip. O botão `Aplicar` exige uma chave ativa.

1. Abra o Ableton Live e abra o painel do PhaseSlip, pela ação **Alinhar fase** no menu de contexto das faixas.
2. Abra **Licença**, no topo do painel.
3. Insira a chave e ative-a.

A ativação precisa de internet: o servidor de licenças do PhaseSlip confere a chave com o Gumroad e devolve uma licença assinada para este computador. Depois da ativação, o PhaseSlip funciona offline por até 14 dias a partir da última conferência, e renova sozinho quando está online, a partir do dia 7. A avaliação grátis do Live dura 10 dias a partir da primeira ativação, e o servidor guarda uma avaliação por computador por edição. A chave grátis está disponível no [Gumroad](https://gabworm.gumroad.com/l/phaseslip-trial).

A mesma chave paga também ativa o Add On do LUNA e o app standalone. A chave de avaliação também, e cada edição conta os seus dias.

### Instalar o Live no Mac

A versão de Mac passa nos testes no macOS, ativa a chave e abre o app. Ela ainda não foi testada dentro do Live nem do LUNA num Mac.

1. Extraia o kit do Live para Mac, `PhaseSlip-1.0.5-Installation-Kit-macOS.zip`.
2. No Terminal, abra a pasta extraída e rode o script.

```bash
bash Install-PhaseSlip.sh
```

O script copia o Remote Script para:

```text
~/Music/Ableton/User Library/Remote Scripts/PhaseSlip
```

Ele apaga também as pastas do nome antigo, `Phase_Align` e `PhaseAlign`.

Abra `PhaseSlip-1.0.5.ablx` no Live para instalar a extensão.

Em **Preferências > Link, Tempo & MIDI > Control Surface**, escolha **PhaseSlip**. Deixe **Input** e **Output** como `None`.

Ative a chave no painel do PhaseSlip. Até lá você pode medir e ouvir, e **Aplicar** fica travado.

## PhaseSlip Standalone

O app standalone é o produto que abre um AAF de qualquer DAW ou editor, sem precisar abrir a DAW. No Windows:

1. Baixe o `PhaseSlip-Standalone-1.0.5-setup.exe`.
2. Dê dois cliques no arquivo.
3. Leia a licença que o instalador mostra e aceite para seguir.
4. Escolha a pasta de instalação, se quiser mudar a que o instalador propõe.
5. O instalador cria um atalho chamado **PhaseSlip**.

O instalador do standalone instala só o app: ele não instala o kit do Live. O kit do Live é um download separado, `PhaseSlip-Live-1.0.5.zip`.

### Ativar a sua chave

A chave do PhaseSlip é ativada na janela de licença do app.

1. Abra o app PhaseSlip.
2. Aperte **Licença**.
3. Insira a chave e ative-a.

A ativação precisa de internet: o servidor de licenças do PhaseSlip confere a chave com o Gumroad e devolve uma licença assinada para este computador. Depois da ativação, o PhaseSlip funciona offline por até 14 dias a partir da última conferência, e renova sozinho quando está online, a partir do dia 7. A avaliação grátis do standalone dura 10 dias a partir da primeira ativação, e o servidor guarda uma avaliação por computador por edição. A chave grátis está disponível no [Gumroad](https://gabworm.gumroad.com/l/phaseslip-trial).

A mesma chave paga também ativa o Add On do LUNA e a extensão do Live. A chave de avaliação também, e cada edição conta os seus dias.

### Atualizar o standalone

Com licença paga ou trial dentro do prazo, o app procura versão nova quando abre e a cada 6 horas. Quando há uma, o botão **Versão nova** mostra as notas e o tamanho do download, e **Instalar** baixa o pacote, confere a assinatura e o SHA-256, fecha, atualiza o app e abre o app de novo. O standalone se atualiza pelo próprio instalador; ele não instala o kit do Live.

## PhaseSlip para LUNA

1. Baixe o `PhaseSlip-LUNA-1.0.5.lunaaddon` e dê dois cliques no arquivo. O LUNA 3.1.1 ou mais novo abre o arquivo.
2. Confirme a instalação no LUNA.
3. No LUNA, confira se `app-reports.app-reports-worker.workers.dev` está liberado em **Settings > Add Ons > SERVERS**.
4. No Add On, aperte **Licença** e ative a chave. A ativação precisa de internet uma vez; depois, o Add On funciona offline por até 14 dias e renova sozinho quando está online.

A mesma chave paga também serve na extensão do Live e no app standalone. A avaliação grátis do LUNA dura 20 dias a partir da primeira ativação, e o servidor guarda uma avaliação por computador por edição. A chave grátis está disponível no [Gumroad](https://gabworm.gumroad.com/l/phaseslip-trial).

Os passos, as permissões de rede e a avaliação estão no [manual do LUNA](../manual/pt-BR/luna.md).

## Usar o PhaseSlip

1. Selecione um trecho no Arrangement e clique com o botão direito nas faixas selecionadas.
2. Escolha a ação do PhaseSlip (`PhaseSlip: Alinhar fase` no menu de contexto).
3. O painel abre como uma página única com todas as faixas do conjunto, e a análise começa sozinha. A barra de cima traz a análise: a faixa de `Referência`, o modo dos `Cortes` (`Sugeridos` ou `Um ajuste por clip`) e o botão `↻ Reanalisar`. O console embaixo traz a linha do trecho e os três passos do processo.
4. Quando a leitura acaba, os trechos de cada clip estão na tela, cada um com seu atraso e, quando o motor não tem certeza dele, seu motivo. A linha do trecho diz o que o motor viu, e o botão `Ajustar`, à direita dela, abre a linha do ajuste, com o valor do trecho em amostras e os controles que o mudam.
5. Escute o original e o alinhado (`▶ Play`, `Original` e `Alinhado` no console; o espaço toca e para). `Alinhado` toca só o que o `Aplicar N trechos` enviaria: para ouvir uma sugestão em revisão, aceite com Enter e recuse com N se ela não ajudar. O botão `Revisar` leva ao próximo trecho a revisar, `Aceitar` marca o trecho e `Não aplicar` o deixa como está.
6. Mude o que quiser mudar: arraste a onda de um trecho para mudar o atraso dele (com Shift o passo é fino), clique na caixa da marca para aceitar o trecho (e de novo para deixar ele de fora), dê duplo clique na onda para cortar o clip ali e pressione o `✕` do corte para unir os dois trechos de novo.
7. O botão `Aplicar N trechos` do console conta os trechos que estão prontos. Pressione para escrever.

Trocar a faixa de `Referência` na barra de cima roda a análise de novo.

O painel e a extensão abrem em inglês. Quando o idioma do sistema é o português, abrem em português.

Nada no Set do Live muda antes de você apertar `Aplicar N trechos`.

## Resolução de problemas

### `PhaseSlip` não aparece na lista de Superfícies de Controle

1. Confirme que o Live estava fechado durante a instalação ou a cópia do Remote Script.
2. Confirme que `__init__.py`, `phase_align.py`, `aplicar_lote.py` e `recorte_wav.py` estão diretamente dentro da pasta `PhaseSlip`.
3. Confirme que o destino é a pasta de *Remote Scripts* da *User Library* do Live:

```text
<User Library>\Remote Scripts\PhaseSlip
```

O Live mostra o caminho da *User Library* em `Preferências > Library`. Normalmente é a pasta `Ableton\User Library` dentro de Documentos do seu usuário. Quando ela fica em outro lugar, rode o instalador com `-UserLibrary "<caminho>"`.

4. Reinicie o Ableton Live.
5. Abra `Preferências > Link, Tempo & MIDI > Control Surface`, selecione `PhaseSlip` e deixe `Input` e `Output` como `None`.

Confirme que as permissões de pasta da organização ou do antivírus não bloquearam o instalador.

### A extensão não aparece no menu Extensions

1. Confirme que a versão instalada do Live é a Live 12 Suite Beta.
2. Confirme que o arquivo se chama `PhaseSlip-1.0.5.ablx` e não foi renomeado.
3. Descompacte o arquivo de novo, se ele foi editado ou copiado pela metade.
4. Abra o arquivo `.ablx` com o Ableton Live, siga as instruções de instalação e reinicie o Live depois.

### O Remote Script não responde

A extensão e o Remote Script falam por UDP em 127.0.0.1:18090. Verifique:

1. Se o Remote Script está selecionado como Superfície de Controle e se `Input` e `Output` estão como `None`.
2. Se nenhuma outra aplicação já está usando a porta UDP 18090.
3. Se o loopback não está bloqueado por uma política local de segurança.

No PowerShell, inspecione a porta com:

```powershell
Get-NetUDPEndpoint -LocalPort 18090
```

Não abra a porta 18090 no firewall, não encaminhe essa porta e não mude o endereço para uma interface de rede.

### Um Remote Script antigo está carregado

Feche o Ableton Live, execute o desinstalador (`Uninstall-PhaseSlip.cmd`, ou `Uninstall-PhaseSlip.ps1` com o PowerShell), confirme que a pasta `PhaseSlip` do Remote Script foi removida, execute o instalador de novo e abra o Live com a Superfície de Controle `PhaseSlip` selecionada.

Se o problema continuar, remova à mão a pasta `PhaseSlip` inteira do local de Remote Scripts e repita a instalação.

## Reinstalação no Windows

Uma reinstalação limpa é: feche o Ableton Live, remova a pasta antiga `PhaseSlip` com o desinstalador ou à mão, execute o instalador, abra `PhaseSlip-1.0.5.ablx` com o Ableton Live, reinicie o Live se for preciso, selecione `PhaseSlip` em `Preferências > Link, Tempo & MIDI > Control Surface`, ative a chave no painel do PhaseSlip e use a ação do PhaseSlip no menu de contexto das faixas selecionadas.

## Desinstalação

### No Windows

- O pacote de extensão sai pelo painel `Extensions` do Live.
- O Remote Script sai com o `Uninstall-PhaseSlip.cmd` (ou `Uninstall-PhaseSlip.ps1` com o PowerShell).
- O app standalone sai em **Configurações > Aplicativos > Aplicativos instalados**, escolhendo **PhaseSlip** e **Desinstalar**.
- O Add On do LUNA sai em **Settings > Add Ons** no LUNA.

### No Mac

1. Rode:

```bash
bash Uninstall-PhaseSlip.sh
```

2. Confirme a pergunta.

O script do Mac remove só as pastas do Remote Script:

```text
~/Music/Ableton/User Library/Remote Scripts/PhaseSlip
```

```text
~/Music/Ableton/User Library/Remote Scripts/Phase_Align
```

```text
~/Music/Ableton/User Library/Remote Scripts/PhaseAlign
```

Ele não remove a extensão do Live.
