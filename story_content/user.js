function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5j2OOi3vyxr":
        Script1();
        break;
  }
}

function Script1()
{
  var player = GetPlayer(); var namaSiswa = player.GetVar("namasiswa"); var kelasSiswa = player.GetVar("kelassiswa"); var skorSiswa = player.GetVar("Score"); var formURL = "https://google.com"; var entryNama = "entry.1210532350"; var entryKelas = "entry.1552947495"; var entrySkor = "entry.1835611342"; var formData = new FormData(); formData.append(entryNama, namaSiswa); formData.append(entryKelas, kelasSiswa); formData.append(entrySkor, skorSiswa); fetch(formURL, { method: "POST", mode: "no-cors", body: formData }).then(function() { console.log("Sukses"); }).catch(function(error) { console.log(error); });
}

