window.addEventListener('load', function () {
    let selectedDeviceId;
    const codeReader = new ZXing.BrowserMultiFormatReader();
    console.log('ZXing code reader initialized');

    const startButton = document.getElementById('startButton');

    startButton.addEventListener('click', () => {
        codeReader.listVideoInputDevices()
            .then((videoInputDevices) => {
                const sourceSelect = document.createElement('select');
                selectedDeviceId = videoInputDevices[0].deviceId;
                if (videoInputDevices.length > 1) {
                    videoInputDevices.forEach((element) => {
                        const sourceOption = document.createElement('option');
                        sourceOption.text = element.label;
                        sourceOption.value = element.deviceId;
                        sourceSelect.appendChild(sourceOption);
                    });

                    sourceSelect.onchange = () => {
                        selectedDeviceId = sourceSelect.value;
                    };

                    const sourceSelectPanel = document.createElement('div');
                    sourceSelectPanel.appendChild(sourceSelect);
                    document.body.insertBefore(sourceSelectPanel, startButton);
                }

                console.log(`Started continuous decode from camera with id ${selectedDeviceId}`);

                codeReader.decodeFromVideoDevice(selectedDeviceId, 'video', (result, err) => {
                    if (result) {
                        console.log(result);
                        // Send the result to the backend
                        fetch('/decode', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                            },
                            body: JSON.stringify({ data: result.text }),
                        })
                        .then(response => response.json())
                        .then(data => {
                            if (data.error) {
                                console.error('Error from backend:', data.error);
                            } else {
                                document.getElementById('document_number').value = data.document_info.document_number;
                                document.getElementById('last_name').value = data.last_name;
                                document.getElementById('second_last_name').value = data.second_last_name;
                                document.getElementById('first_name').value = data.first_name;
                                document.getElementById('middle_name').value = data.middle_name;
                                document.getElementById('gender').value = data.gender;
                                document.getElementById('birth_date').value = data.birth_date;
                                document.getElementById('blood_type').value = data.blood_type;
                            }
                        })
                        .catch((error) => {
                            console.error('Error:', error);
                        });
                    }
                    if (err && !(err instanceof ZXing.NotFoundException)) {
                        console.error(err);
                    }
                });
            })
            .catch((err) => {
                console.error(err);
            });
    });
});