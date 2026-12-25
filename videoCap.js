/*
#!name=videoCap
#!desc=视频url抓取

[Script]
爱壹帆 = type=http-response,engine=jsc,script-path=https://raw.githubusercontent.com/lzy0699/javaScripts/main/videoCap.js,pattern=https:\/\/(m10|api).(kubb|iyf).tv\/(v3|api)\/(Video|video)\/(play|getPlayInfo|getplaydata)\?.*,max-size=131072,requires-body=true,timeout=10,script-update-interval=0,enable=true


[MITM]
hostname = %INSERT% api.iyf.tv,m10.iyf.tv,api.kubb.tv,m10.kubb.tv

*/

function writeUrl(link){
  $persistentStore.write(link, "url");
  $notification.post("爱壹帆", "", link);
}
function getLink(resp,flag){
  var link,list,video,i
  if(flag){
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
  }else{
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
  }
}

//
var resbody=JSON.parse($response.body);
var url=$request.url;
var data=resbody;
getLink(data,url.indexOf("api.")>-1)

$done({});