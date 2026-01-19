import * as THREE from 'three';
import { GUI } from 'lil-gui';

const darkPink = 0xab3736
const lightPink = 0xd24f49

export class Hippo {
    /** @type {THREE.Group} */
    scene;
    constructor() {
        this.scene = new THREE.Group();
        // create body
        const darkPinkMat = new THREE.MeshBasicMaterial({ color: darkPink });
        const lightPinkMat = new THREE.MeshStandardMaterial({ color: lightPink });
        const bodyGeo = new THREE.BoxGeometry(1,1,1);
        const bodyMat = new THREE.MeshStandardMaterial({ color: 0xa5886c })
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        body.position.setY(0.5 + 0.25)
        this.scene.add(body);
        // create feet
        const footGeo = new THREE.BoxGeometry(0.25, 0.25, 0.25);
        const frontLeftFoot = new THREE.Mesh(footGeo, bodyMat);
        frontLeftFoot.position.set(0.5 - 0.125, 0.125, 0.5 - 0.125);
        this.scene.add(frontLeftFoot)
        const frontRightFoot = new THREE.Mesh(footGeo, bodyMat)
        frontRightFoot.position.set(-0.5 + 0.125, 0.125, 0.5 - 0.125);
        this.scene.add(frontRightFoot);
        const backLeftFoot = new THREE.Mesh(footGeo, bodyMat)
        backLeftFoot.position.set(0.5 - 0.125, 0.125, -0.5 + 0.125);
        this.scene.add(backLeftFoot);
        const backRightFoot = new THREE.Mesh(footGeo, bodyMat)
        backRightFoot.position.set(-0.5 + 0.125, 0.125, -0.5 + 0.125);
        this.scene.add(backRightFoot);
        // create snout
        const snoutGeo = new THREE.BoxGeometry(7/8, 3/8, 6/8);
        const snout = new THREE.Mesh(snoutGeo, bodyMat);
        snout.position.set(0, (3/16)+(1/4)+(4/8), 1-(1/8));
        this.scene.add(snout)
        const snoutBottomGeo = new THREE.BoxGeometry(7/8, 1/8, 6/8);
        const snoutBottom = new THREE.Mesh(snoutBottomGeo, [bodyMat, bodyMat, lightPinkMat, bodyMat, bodyMat, bodyMat]);
        snoutBottom.position.set(0, (1/16)+(1/4), 1-(1/8));
        this.scene.add(snoutBottom)
        const snoutBackGeo = new THREE.BoxGeometry(7/8, 3/8, 1/8);
        const snoutBack = new THREE.Mesh(snoutBackGeo, [bodyMat, bodyMat, bodyMat, bodyMat, lightPinkMat, bodyMat]);
        snoutBack.position.set(0, (3/16)+(1/4)+(1/8), (1/16)+(1/2));
        this.scene.add(snoutBack)

    }
}