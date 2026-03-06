var APP_DATA = {
  "scenes": [
    {
      "id": "0-entrada-y-cocina",
      "name": "Entrada y cocina",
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
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": -1.4904054036727352,
        "pitch": 0.282914489942101,
        "fov": 1.4010588678110822
      },
      "linkHotspots": [
        {
          "yaw": -1.5443080615431057,
          "pitch": 0.3766128574266503,
          "rotation": 4.71238898038469,
          "target": "2-cama"
        },
        {
          "yaw": -1.6893661352844465,
          "pitch": 0.1942811697530349,
          "rotation": 10.995574287564278,
          "target": "3-sofa"
        },
        {
          "yaw": -1.6865614236194801,
          "pitch": 0.010896042450088572,
          "rotation": 0,
          "target": "4-vistas"
        },
        {
          "yaw": 3.123700136122115,
          "pitch": 0.5213108777558446,
          "rotation": 0,
          "target": "1-bao"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-bao",
      "name": "Baño",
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
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": 2.5128613971088978,
        "pitch": 0.3886899853065948,
        "fov": 1.4010588678110822
      },
      "linkHotspots": [
        {
          "yaw": 0.18300206076217052,
          "pitch": 0.3591783475337458,
          "rotation": 0,
          "target": "0-entrada-y-cocina"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-cama",
      "name": "Cama",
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
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": -2.519770107681392,
        "pitch": 0.22809067234976865,
        "fov": 1.4010588678110822
      },
      "linkHotspots": [
        {
          "yaw": -1.7900139904588528,
          "pitch": 0.3986736827969892,
          "rotation": 10.995574287564278,
          "target": "3-sofa"
        },
        {
          "yaw": -1.7215074212115606,
          "pitch": 0.005622978573674331,
          "rotation": 0,
          "target": "4-vistas"
        },
        {
          "yaw": 1.7097275797094333,
          "pitch": 0.40737474178871835,
          "rotation": 0,
          "target": "0-entrada-y-cocina"
        },
        {
          "yaw": 1.8950651371909766,
          "pitch": 0.10706580812534128,
          "rotation": 7.853981633974483,
          "target": "1-bao"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-sofa",
      "name": "Sofa",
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
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": 3.0130103578732186,
        "pitch": 0.19700384836701978,
        "fov": 1.4010588678110822
      },
      "linkHotspots": [
        {
          "yaw": -2.9811862645881746,
          "pitch": 0.28283253573214395,
          "rotation": 1.5707963267948966,
          "target": "2-cama"
        },
        {
          "yaw": 3.089024614201646,
          "pitch": 0.2309069427211341,
          "rotation": 0,
          "target": "0-entrada-y-cocina"
        },
        {
          "yaw": -3.1194169441809763,
          "pitch": 0.03678854942323717,
          "rotation": 1.5707963267948966,
          "target": "1-bao"
        },
        {
          "yaw": 0.0002470420728641898,
          "pitch": 0.2139121772673711,
          "rotation": 0,
          "target": "4-vistas"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-vistas",
      "name": "Vistas",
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
      "faceSize": 1344,
      "initialViewParameters": {
        "yaw": 2.1599007231806455,
        "pitch": 0.22075129039332708,
        "fov": 1.4010588678110822
      },
      "linkHotspots": [
        {
          "yaw": -0.2464947878271282,
          "pitch": -0.0029262414816244586,
          "rotation": 0,
          "target": "3-sofa"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "202603_28001_V2_ap01",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
