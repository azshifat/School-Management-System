$('#addTeacherForm').submit(function (e) {
    e.preventDefault();

    let formData = {
        name: $('#name').val(),
        email: $('#email').val(),
        phone: $('#phone').val(),
        _token: $('meta[name="csrf-token"]').attr('content'),
    };

    $.ajax({
        url: '/teacher/add',
        method: 'POST',
        data: formData,
        success: function (response) {
            alert(response);
            $('#addTeacherForm')[0].reset();
            $('#addTeacherModal').hide();
            location.reload();
        },
        error: function (response) {
            if (response.responseJSON && response.responseJSON.errors) {
                $.each(response.responseJSON.errors, function (key, value) {
                    $('#' + key + '_error').text(value);
                });
            } else {
                alert('An unexpected error occurred.');
            }
        }
    });
});



$(document).ready(function () {

    // ✅ Open Edit Modal and Load teacher Data
    $(document).on('click', '.edit-btn', function (e) {
        e.preventDefault();
        let teacherId = $(this).data('id');

        $.get('/teacher/edit/' + teacherId, function (data) {
            $('#edit_id').val(data.teacher.id);
            $('#edit_name').val(data.teacher.name);
            $('#edit_email').val(data.teacher.email);
            $('#edit_phone').val(data.teacher.phone);
            

            $('#editTeacherModal').css('display', 'flex');
        });
    });

    // ✅ Submit Update Form
    $('#editTeacherForm').submit(function (e) {
        e.preventDefault();

        let formData = {
            id: $('#edit_id').val(),
            name: $('#edit_name').val(),
            email: $('#edit_email').val(),
            phone: $('#edit_phone').val(),
            _token: $('meta[name="csrf-token"]').attr('content'),
        };

        $.ajax({
            url: '/teacher/update',
            method: 'POST',
            data: formData,
            success: function (response) {
                alert(response);
                $('#editTeacherForm')[0].reset();
                $('#editTeacherModal').hide();
                location.reload();
            },
            error: function (response) {
                if (response.responseJSON && response.responseJSON.errors) {
                    $.each(response.responseJSON.errors, function (key, value) {
                        $('#' + key + '_error').text(value);
                    });
                } else {
                    alert('An unexpected error occurred.');
                }
            }
        });
    });


    $(document).off('click', '.delete-btn').on('click', '.delete-btn', function(e) {
        e.preventDefault();
    
        let btn = $(this);
        let url = btn.data('url');
    
        if (!confirm('Are you sure you want to delete this item?')) return;
    
        $.ajax({
            url: url,
            method: 'GET', // match your route
            success: function (response) {
                alert(response.message);
                location.reload();
            },
            error: function (xhr) {
                console.error(xhr.responseText);
                alert('Failed to delete. Check console.');
            }
        });
    });

    // ✅ Close modal when clicking outside
    $(window).on('click', function (e) {
        if ($(e.target).hasClass('modal-container')) {
            $('.modal-container').hide();
        }
    });


});
