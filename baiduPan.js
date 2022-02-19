//$done();
function makeRandomInt(max, min) {
  return Math.floor(Math.random() * (max - min) + min);
}
var body = $response.body;
var k=0;
var flag=0;
var info = JSON.parse(body);
if(flag){
if (info.urls) {
  var urls = [];
  for (var i = 0; i < info.urls.length; i++) {
    if (info.urls[i].url.indexOf("allall") > -1) {
      urls.push(info.urls[i]);
    }
  }
  k=makeRandomInt(urls.length, 0);
  info.urls = [urls[k]];
}
}else{
k= makeRandomInt(info.urls.length, 0);
info.urls=[info.urls[k]];
}
body = JSON.stringify(info);
$done({ body: body });
$notification.post("baidu"+k, "", info.urls[0].url);

$notification.post("baiduX"+k, "", body);

$persistentStore.write(body,"url");
