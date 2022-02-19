var info=$response.body;
//$notification.post("爱奇艺1", "", info);
var regx = /\((\{.+?\})\);/;
info="{"+info.split("({")[1].split(");")[0]

  info = JSON.parse(info);
 //$notification.post("爱奇艺", "", info.code);
  //console.warn(info);
  var urls = [];
  var videos = info["data"]["program"]["video"];
  for (var i = 0; i < videos.length; i++) {
    if (videos[i]["url"]) {
      urls.push(videos[i]["url"]);
    } else if (videos[i]["m3u8Url"]) {
      urls.push(videos[i]["m3u8Url"]);
    } else if (videos[i]["mk"]) {
      urls.push(videos[i]["mk"]);
    }
  }
  //console.warn(urls);
if(urls.length>0){
//  var url= $request.url;
  //$notification.post("央视频", "", JSON.stringify($request.headers));
$persistentStore.write(urls[0],"url");
  $notification.post("爱奇艺", "", urls[0]);
 
  $done({});
}
