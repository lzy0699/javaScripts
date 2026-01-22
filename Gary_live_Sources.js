// (^http:\/\/gary.com)|(^https:\/\/tg-sub-bot.sharewithyou.dpdns.org\/m3u\?token=)

var isDebug=true;
//var isDebug=false;

function surge_exec() {
  //  $notification.post("test","","Gary")
  var options, scheme;
  var url = $request.url;
  var regx = /(#EXTINF:[\s\S]+?)https:\/\/tg-sub-bot.sharewithyou.dpdns.org\/play\?.+?&v=(.+)/g;
  var text = $persistentStore.read("Gary");
  if (url.indexOf("gary") == -1) {
    if (text == "undefined" || text == "") {
      options = {
        url: url,
        headers: $request.headers,
        //body: "{}",
        timeout: 5
      };

      try {
        $httpClient.get(options, function (error, response, data) {
          if (error == null && response.status == 200) {
            var text = JSON.stringify({
              data: data,
              response: response
            });
            $persistentStore.write(text, "Gary");
            scheme = "jsbox://run?name=" + encodeURIComponent("Gary海外直播源");
            options = {
              action: "open-url",
              url: scheme
            };
            $notification.post(
              "✅Gary源获取成功",
              "",
              "加密数据已保存，请运行JSBox脚本进行解密。",
              options
            );
          } else {
            $notification.post("❌Gary源获取失败", "", "");
          }
          $done({ response: {} }); // 中断请求
        });
      } catch (err) {
        $notification.post("❌Gary源获取失败❌", "", "");
        $done({ response: {} }); // 中断请求
      }
    } else {
      var e = regx.exec(text);
      if (e != null) {
        scheme = "jsbox://run?name=" + encodeURIComponent("Gary海外直播源");
        options = {
          action: "open-url",
          url: scheme
        };
        $notification.post(
          "❌Gary源获取失败",
          "",
          "请先运行JSBox进行解密。",
          options
        );

        $done({ response: {} }); // 中断请求
      } else {
        var response = JSON.parse(text);
        $persistentStore.write("", "Gary"); //置空
        $notification.post("Surge✅Gary源推送成功！", "", "");
        $done({
          response: response
        });
      }
    }
  } else {
    if ($request.method == "GET") {
      $notification.post("JSBox✅Gary源获取成功", "", "");
      $done({
        response: {
          status: 200,
          body: text
        }
      });
    } else {
      text = $request.body.split("\n")[4];
      $persistentStore.write(text, "Gary");
      scheme = "aptv://";
      options = {
        action: "open-url",
        url: scheme
      };
      $notification.post(
        "JSBox✅解密保存成功",
        "",
        "请到播放器中刷新Gary源配置",
        options
      );
      $done({ response: {} }); // 中断请求
    }
  }
}

function decode64(s) {
  s = s + "=".repeat(4 - (s.length % 4)); //补齐等号
  return $text.base64Decode(s);
}

function removeNUL(s) {
  // 移除不可见字符
  var NUL = String.fromCharCode(0);
  while (s.indexOf(NUL) > -1) s = s.replace(NUL, "");
  return s;
}


async function jsbox_exe() {
  var url = "http://gary.com";
  var data = await $http.get(url);
  console.log(data);
  //return
  var regx = /(#EXTINF:[\s\S]+?)https:\/\/tg-sub-bot.sharewithyou.dpdns.org\/play\?.+?&v=(.+)/g;
  if (data.data == ""&&!isDebug) {
    $ui.toast("❌获取Gary源失败，返回为空！");
  } else if (!data.data.hasOwnProperty("body")||isDebug) {
    var text = data.data.data;
    if(isDebug){
      var cache=$cache.get("Gary");
      text=cache.Gary;
      console.error(typeof text)
    }else{
      $cache.set("Gary",{"Gary":text});
    }
 
    var e,
      link,
      dlink,
      s,
      count1 = 0,
      count2=0;
    var urls = [];
    var prefix = "https://fast-tv-proxy.sharewithyou.dpdns.org/?play=";
    var text_new = text.replace(/#EXT-X-SUB-URL .+/, "");
    //  text_new=text_new.replace(/ url-tvg=".+/,"")
    text_new = text_new.replace(/# ==[\s\S]+?授权用户[\s\S]+?=====\n/, "");
    while ((e = regx.exec(text)) != null) {
      //    break
      count1++;
      //link=decodeURIComponent(e[1]);
      s = e[2];
      if (s.indexOf("_") > -1) {
        var arr = s.split("_");
        link = decode64(arr[0]) + "?" + decode64(arr[1]);
      } else {
        link = decode64(s);
      }
      link = removeNUL(link);

      if (link.indexOf(prefix) == 0) {
        //url=url.replace(prefix,"")
        dlink = link.split(prefix)[1];
        //if(count==530) console.error(dlink)
        count2++;
        link = prefix + encodeURIComponent(dlink);
        //        link = link.replace(/%00/g, "");
        //console.log(link)
        link = link + "\n" + e[1] + dlink;
      }
      //if(s.indexOf("_")>-1) console.error(link)
      //urls.push(url)
      text_new = text_new.replace(e[0], e[1] + link);
    }
//    console.error(count1);
//    console.error(count2);

    text = text_new;
    console.warn(text);
   // $clipboard.text=text
    //return
    var response = data.data.response;
    if(isDebug) response={};
    response.body = text;
    console.log(response);

    /*
  var result=await $http.post({
    url: url,
    header:{"Content-Type":"application/json"},
    body:response,
  })*/
    // 文本内容过多，改用upload文件的形式传送数据，否则可能发送的内容不完整，不知道是jsbox的原因还是surge的原因。
    var result = await $http.upload({
      url: url,
      files: [
        {
          data: $data({ string: JSON.stringify(response) }),
          filename: "Gary.txt",
          name: "file"
        }
      ],
      //header:{"Content-Type":"application/json"},
      //header:{"Content-Type":"application/octet-stream"},
      //body:$data({string:JSON.stringify(response)}),
      //
      body: response
    });
    console.log(result.response);
    $ui.alert(`JSBox解密成功！\n共${count1}+${count2}=${count1+count2}条数据。`)
  } else {
    $ui.alert("Gary源已经解密，勿重复操作‼️");
  }
}

function isJSBox() {
  try {
    $env.app;
    return true;
  } catch (err) {
    return false;
  }
}

if (isJSBox()) {
  //await jsbox_exe();
} else {
  surge_exec();
}
