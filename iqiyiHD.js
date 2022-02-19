var body=$response.body;
var info=JSON.parse(body);
info.adSlots=[];
body=JSON.stringify(info);
$done({body:body});
$notification.post("爱奇艺AD", "", "url");
