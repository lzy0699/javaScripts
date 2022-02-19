var body=$response.body;
//$notification.post("test", "", "");
body=body.replace(/#EXTINF:[\s\S]+?https?:\/\/data.video.iqiyi.com\/videos\/ots\S+[\s\S]+?(#EXTINF:\d+,\nhttps?:\/\/data.video.iqiyi.com\/videos\/vts)/g, '$1');
$notification.post("爱奇艺m3u8去广告", "", "");
$done({body:body});
