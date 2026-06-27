// 分類資料。
function classifyData(json) {
    let data = {};
    $.each(json.elements, function(i, element) {
        let typeMap = data[element.type];
        if (!typeMap) {
            typeMap = {};
            data[element.type] = typeMap;
        }

        if (!typeMap[element.id]) {
            typeMap[element.id] = element;
        }
    });    
    return data;
}
function parseRelation(relationId, json) {
    let data = classifyData(json);

    let stations = [];
    let ways = [];
    $.each(data.relation[relationId].members, function(iMember, member) {
        if (member.type=="node" && member.role=="stop") {
            let n = data.node[member.ref];
            stations.push({
                id:""+n.id,
                name:n.tags.name,
                latLng:[n.lat, n.lon]
            });
        } else if (member.type=="way") {
            let way = data.way[member.ref];
            let waypoints = [];
            $.each(way.nodes, function(i, n) {
                let waypoint = data.node[n];
                waypoints.push([waypoint.lat, waypoint.lon]);
            });
            ways.push(waypoints);
        }
    });

    return {
        stations: stations,
        ways: ways
    };
}

function parseWay(wayId, json) {
    let data = classifyData(json);

    let waypoints = [];
    $.each(data.way[wayId].nodes, function(i, n) {
        let waypoint = data.node[n];
        waypoints.push([waypoint.lat, waypoint.lon]);
    });

    return waypoints;
}

export default {
    parseRelation,
    parseWay
};