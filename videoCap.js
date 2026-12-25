/*
#!name=videoCap
#!desc=视频url抓取

[Script]
爱壹帆 = type=http-response,engine=jsc,script-path=https://raw.githubusercontent.com/lzy0699/javaScripts/main/videoCap.js,pattern=^https:\/\/(m10|api).(kubb|iyf).tv\/(v3|api)\/(Video|video)\/(play|getPlayInfo|getplaydata)\?.*,max-size=131072,requires-body=true,timeout=10,script-update-interval=0,enable=true

nbpicture = type=http-response,engine=jsc,script-path=https://raw.githubusercontent.com/lzy0699/javaScripts/main/videoCap.js,pattern=^http:\/\/tencent.nbpicture.xyz\/jx\?url=.*,max-size=131072,requires-body=true,timeout=10,script-update-interval=0,enable=true

rrsp = type=http-response,engine=jsc,script-path=https://raw.githubusercontent.com/lzy0699/javaScripts/main/videoCap.js,pattern=^http:\/\/49.233.180.127.*?\/rrsp.php\/\?url=.*,max-size=131072,requires-body=true,timeout=10,script-update-interval=0,enable=true

bba = type=http-response,engine=jsc,script-path=https://raw.githubusercontent.com/lzy0699/javaScripts/main/videoCap.js,pattern=^http:\/\/113.207.105.193.*?\/bba\?url=.*,max-size=131072,requires-body=true,timeout=10,script-update-interval=0,enable=true

[MITM]
hostname = %INSERT% api.iyf.tv,m10.iyf.tv,api.kubb.tv,m10.kubb.tv

*/

function writeUrl(link){
  $persistentStore.write(link, "url");
  $notification.post("videoCap", "", link);
}

function getLink(resp,url){
  var link,list,video,i
  if(url.indexOf("api.kubb")>-1||url.indexOf("api.iyf")>-1){
    list=resp.data.list
        //console.warn(resp)
        for(i=0;i<list.length;i++){
          video=list[i]
          if(video.mediaUrl){
            link=video.mediaUrl
            writeUrl(link)
            break
          }
          }
  }else if(url.indexOf("m10.kubb")>-1||url.indexOf("m10.iyf")>-1){
    list=resp.data.info[0].flvPathList
        //console.warn(resp)
        for(i=0;i<list.length;i++){
          video=list[i]
          if(video.rtmp){
            link=video.rtmp
            writeUrl(link)
            break
          }
          }
  }else if(url.indexOf("nbpicture")>-1||url.indexOf("49.233.180.127")>-1){
    if(resp.code==200){
        //console.warn(resp)
      link=resp.url
      writeUrl(link)
     }
  }else if(url.indexOf("113.207.105.193")>-1){
    if(resp.url){
        //console.warn(resp)
      link=resp.url
      writeUrl(link)
     }
  }
}

//

var url=$request.url;
$notification.post("videoCap", "Start", url);
var resbody=JSON.parse($response.body);
var data=resbody;
getLink(data,url)

$done({});