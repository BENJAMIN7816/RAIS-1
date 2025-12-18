var APP_DATA = {
  "scenes": [
    {
      "id": "0-fw",
      "name": "FW",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.06445578172848698,
        "pitch": -0.0038926937249232907,
        "fov": 1.38217411905719
      },
      "linkHotspots": [
        {
          "yaw": 0.27524466701943595,
          "pitch": 0.19645148451375505,
          "rotation": 0,
          "target": "1-sit-out"
        },
        {
          "yaw": 0.8915124378849537,
          "pitch": 0.06408169194090618,
          "rotation": 0,
          "target": "2-garden"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-sit-out",
      "name": "SIT OUT",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.2171063685756174,
          "pitch": 0.20418460907983516,
          "rotation": 0,
          "target": "0-fw"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-garden",
      "name": "GARDEN",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.5084807222705852,
          "pitch": 0.05425660317732195,
          "rotation": 0,
          "target": "0-fw"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
