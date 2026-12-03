const btnLoad = document.getElementById("btnLoad");
const statusEl = document.getElementById("status");
const summaryEl = document.getElementById("summary");
const tbody = document.getElementById("tbody");

function formatMoney(n) {
  return Number(n).toLocaleString("vi-VN");
}

async function loadData() {
  const min = document.getElementById("min").value.trim();
  const sapxep = document.getElementById("sapxep").value;

  // Dùng đường dẫn tương đối để cùng origin và cùng HTTPS
  let url = "/api/thongke?sapxep=" + encodeURIComponent(sapxep);
  if (min !== "") {
    url += "&min=" + encodeURIComponent(min);
  }

  statusEl.className = "status";
  statusEl.textContent = "Đang tải dữ liệu...";
  tbody.innerHTML = "";
  summaryEl.innerHTML = "";

  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error("HTTP " + res.status);
    }

    const data = await res.json();

    if (data.ok !== 1) {
      throw new Error("API trả về lỗi: " + data.msg);
    }

    statusEl.className = "status ok";
    statusEl.textContent = "Kết quả: " + data.msg;

    summaryEl.innerHTML =
      "<b>Tổng tiền:</b> " + formatMoney(data.tong) + "<br>" +
      "<b>Trung bình:</b> " + formatMoney(data.trungbinh) + "<br>" +
      "<b>Người cao nhất:</b> " + (data.cao_nhat ?? "Không có");

    data.dssv.forEach((sv, i) => {
      const tr = document.createElement("tr");

      const tdStt = document.createElement("td");
      tdStt.textContent = i + 1;

      const tdName = document.createElement("td");
      tdName.textContent = sv.name;

      const tdMoney = document.createElement("td");
      tdMoney.className = "money";
      tdMoney.textContent = formatMoney(sv.money);

      tr.append(tdStt, tdName, tdMoney);
      tbody.appendChild(tr);
    });

    if (data.dssv.length === 0) {
      tbody.innerHTML = '<tr><td colspan="3">Không có sinh viên phù hợp</td></tr>';
    }
  } catch (err) {
    statusEl.className = "status err";
    statusEl.textContent = "Lỗi khi gọi API: " + err.message;
  }
}

btnLoad.addEventListener("click", loadData);

// Tự động tải dữ liệu khi mở trang
loadData();