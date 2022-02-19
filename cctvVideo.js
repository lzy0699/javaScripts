var url= $request.url;
//$notification.post("央视频", "", JSON.stringify($request.headers));
if($request.headers["User-Agent"].indexOf("like")==-1){
if(url.indexOf("mp4playcloud")==-1||$request.headers["Range"]=="bytes=0-0"){
$notification.post("央视频", "", url);
$persistentStore.write(url,"url");
}
}

$done({});
