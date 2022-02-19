if($request.headers["User-Agent"].indexOf("ijkplayer")>-1){
$notification.post("玉米视频", "", $request.url);
$persistentStore.write($request.url,"url");
}
$done({});
