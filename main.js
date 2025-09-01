
let votedPresident = false;
let votedVice = false;
let votingStarted = false;

let votes = {
  president: { yes: 0, no: 0 },
  vice: { yes: 0, no: 0 }
};

function startVoting() {
  // 선생님 비밀번호 필요
  const password = prompt("투표를 시작하려면 비밀번호를 입력하세요:");
  if (password !== "teacher2025") {
    // 비번 틀리면 시작 안 됨
    alert("비밀번호가 틀렸습니다.");
    return;
  }
  votingStarted = true;
  document.getElementById("votingDisabled").classList.add("hidden");
  alert("투표가 시작되었습니다.");
}

function vote(role, value) {
  if (!votingStarted) {
    alert("아직 선생님이 투표 시작을 안 했어. 기다려.");
    return;
  }

  if (role === 'president' && votedPresident) {
    alert('이미 반장 투표했어.');
    return;
  }
  if (role === 'vice' && votedVice) {
    alert('이미 부반장 투표했어.');
    return;
  }

  votes[role][value]++;

  if (role === 'president') {
    votedPresident = true;
    localStorage.setItem('votedPresident', true);
  }

  if (role === 'vice') {
    votedVice = true;
    localStorage.setItem('votedVice', true);
  }

  alert(`${role === 'president' ? '반장' : '부반장'} 투표 완료!`);
}

function showResults() {
  const password = prompt("결과를 보려면 비밀번호를 입력하세요:");
  if (password !== "teacher2025") {
    // 비번 틀리면 시작 안 됨
    alert("비밀번호가 틀렸습니다. 접근 불가.");
    return;
  }

  const el = document.getElementById("results");
  el.innerHTML = `
    <table class="table-auto w-full text-sm text-left text-gray-700 mb-4 border border-gray-300">
      <thead class="text-xs text-gray-600 uppercase bg-gray-100">
        <tr>
          <th class="px-4 py-2">직책</th>
          <th class="px-4 py-2">찬성</th>
          <th class="px-4 py-2">반대</th>
        </tr>
      </thead>
      <tbody>
        <tr class="border-t">
          <td class="px-4 py-2 font-semibold">반장 (공채은)</td>
          <td class="px-4 py-2">${votes.president.yes}</td>
          <td class="px-4 py-2">${votes.president.no}</td>
        </tr>
        <tr class="border-t">
          <td class="px-4 py-2 font-semibold">부반장 (송윤아)</td>
          <td class="px-4 py-2">${votes.vice.yes}</td>
          <td class="px-4 py-2">${votes.vice.no}</td>
        </tr>
      </tbody>
    </table>

    <canvas id="voteChart" width="400" height="200"></canvas>
  `;
  el.classList.remove("hidden");

  const ctx = document.getElementById('voteChart').getContext('2d');
  new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['반장-찬성', '반장-반대', '부반장-찬성', '부반장-반대'],
      datasets: [{
        label: '득표 수',
        data: [
          votes.president.yes,
          votes.president.no,
          votes.vice.yes,
          votes.vice.no
        ],
        backgroundColor: [
          'rgba(59, 130, 246, 0.7)',
          'rgba(239, 68, 68, 0.7)',
          'rgba(139, 92, 246, 0.7)',
          'rgba(239, 68, 68, 0.7)'
        ],
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true,
          precision: 0
        }
      }
    }
  });
}

function resetVotes() {
  votes = {
    president: { yes: 0, no: 0 },
    vice: { yes: 0, no: 0 }
  };
  votedPresident = false;
  votedVice = false;
  localStorage.removeItem('votedPresident');
  localStorage.removeItem('votedVice');

  const el = document.getElementById("results");
  el.innerHTML = "";
  el.classList.add("hidden");
  alert('투표가 초기화되었습니다. 다시 투표할 수 있어요.');
}

window.onload = () => {
  votedPresident = localStorage.getItem('votedPresident') === 'true';
  votedVice = localStorage.getItem('votedVice') === 'true';
};
