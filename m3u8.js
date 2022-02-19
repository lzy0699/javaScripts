//if($request.headers["User-Agent"].indexOf("ijkplayer")>-1){
// Nplayer: AppleCoreMedia/1.0.0.19A404 (iPhone; U; CPU OS 15_0_2 like Mac OS X; zh_cn)
if($request.headers["User-Agent"].indexOf("AppleCoreMedia") !=0){

$notification.post("通用m3u8", "", $request.url);
$persistentStore.write($request.url,"url");
}
$done({});
