<script>
  import { onMount } from 'svelte';
  import { io } from 'socket.io-client';
  import SharedBoard from '$lib/components/SharedBoard.svelte';
  import RulesButton from '$lib/components/RulesButton.svelte';
  import RulesPanel from '$lib/components/RulesPanel.svelte';
  import { showToast } from '$lib/stores/notifications.js';
  import { standardConfig } from '$lib/modes/standard.js';

  let socket;
  let rulesOpen = $state(false);
  let board = $state(Array(8).fill(null).map(() => Array(8).fill(null)));
  let myRole = $state(null);
  let currentTurn = $state('white');
  let captured = $state({ white: 0, black: 0 });
  let statusMessage = $state('Подключение к комнате...');
  let selectedSquare = $state(null);
  let inCheck = $state(false);
  let gameId = 'standard-room-1';

  onMount(() => {
    socket = io();
    socket.emit('joinStandardGame', { gameId });

    socket.on('standardPlayerRole', ({ role, board: serverBoard, turn, captured: serverCaptured }) => {
      myRole = role;
      board = serverBoard;
      currentTurn = turn;
      captured = serverCaptured ?? { white: 0, black: 0 };
      statusMessage = role === 'white' 
        ? 'Вы играете за Белых. Ожидание соперника...' 
        : 'Вы играете за Черных. Ожидание соперника...';
    });

    socket.on('standardGameReady', ({ board: serverBoard, turn, captured: serverCaptured }) => {
      board = serverBoard;
      currentTurn = turn;
      captured = serverCaptured ?? captured;
      statusMessage = 'Игра началась! Ходят белые.';
    });

    socket.on('standardMoveMade', (data) => {
      board = data.board;
      currentTurn = data.turn;
      captured = data.captured ?? captured;
      inCheck = data.inCheck ?? false;
      
      if (data.status.gameOver) {
        statusMessage = `Игра окончена! ${data.status.winner === 'Ничья' ? 'Ничья' : 'Победили: ' + data.status.winner} (${data.status.reason})`;
      } else {
        statusMessage = `Ход: ${currentTurn === 'white' ? 'Белые' : 'Черные'}${inCheck ? ' — Шах!' : ''}`;
      }
    });

    socket.on('standardErrorMsg', (msg) => showToast(msg, 'error'));
    return () => socket.disconnect();
  });

  function handleCellClick({ sqName }) {
    if (myRole !== currentTurn) {
      statusMessage = 'Сейчас не ваша очередь!';
      return;
    }
    if (!selectedSquare) {
      const fileIndex = sqName.charCodeAt(0) - 97;
      const rankIndex = 8 - parseInt(sqName[1]);
      const piece = board[rankIndex]?.[fileIndex];
      const expectedColorCode = myRole === 'white' ? 'w' : 'b';
      if (piece && piece.color === expectedColorCode) {
        selectedSquare = sqName;
      }
    } else {
      socket.emit('makeStandardMove', { gameId, from: selectedSquare, to: sqName });
      selectedSquare = null;
    }
  }
</script>

<main class="container">
  <h1>Шахматы: {standardConfig.name} (Онлайн) <RulesButton bind:open={rulesOpen} /></h1>
  <p class="status">{statusMessage}</p>
  <div class="captures"><span>Белые съели: <b>{captured.white}</b></span><span>Чёрные съели: <b>{captured.black}</b></span></div>
  <div class="game-row">
    <div class="board-wrap">
      <SharedBoard {board} {myRole} {selectedSquare} onCellClick={handleCellClick} />
    </div>
    <RulesPanel rules={standardConfig.rules} bind:open={rulesOpen} />
  </div>
</main>

<style>
  main { text-align: center; font-family: sans-serif; }
  .status { font-weight: bold; color: red; margin: 10px 0; }
  .captures { display: flex; justify-content: center; gap: 24px; margin: 12px 0; }
  .game-row { display: flex; flex-wrap: wrap; gap: 24px; align-items: flex-start; justify-content: center; text-align: left; }
  .board-wrap { flex: 0 0 auto; }
</style>
